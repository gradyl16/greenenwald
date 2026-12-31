---
title: Dynamic Analysis with Frida
description: While static analysis can give us a good picture of what a program might do, it misses runtime state. Learn how to apply the world's best dynamic analysis framework to inspect processes at runtime.
date: "2026-12-30"
draft: false
tags: [security, analysis, typescript, python]
---

Have you ever wanted to look over a process' shoulder while it works? To see exactly which password it's comparing yours against, or what that flashlight app is _really_ doing with your microphone? That's what **dynamic analysis** is for, and [Frida](https://frida.re) is my favorite way to do it.

Here, we'll break into a tiny program on our own computer, automate the break-in with Python, and then point the same ideas at an Android app.

## Reading the Recipe vs. Tasting the Soup

There are two broad ways to figure out what a program does:

- **Static analysis** studies the program without running it: reading source code, disassembling a binary, or decompiling an APK.
- **Dynamic analysis** loads the program into memory and watches what happens: which functions get called, with what arguments, and what they return.

Static analysis can show you every path a program _could_ take, but it misses anything that only exists at runtime, like decrypted strings, server responses, and code that gets downloaded later. Dynamic analysis hands you the real values, but only for the code that actually runs. If you never press the button, you never see what it does. In practice, you'll bounce between the two: static analysis tells you where to look, and dynamic analysis tells you what's there.

## So, What Is Frida?

Frida is a **dynamic instrumentation** toolkit. It injects a JavaScript engine into a running process, then lets your scripts read memory, call functions, and rewrite behavior on the fly. You don't need the source code, and you don't need to recompile anything.

There are two primary components:

- the **agent**, a script that runs _inside_ the target process
- the **client**, a program that runs _outside_ of it, loads the agent, and collects whatever it reports

Installing it takes one command, ideally in a virtual environment:

```bash
pip install frida frida-tools
```

I'm using Frida 17 on Linux. That version removed several older APIs, so if a tutorial tells you to call `Module.findExportByName(null, "open")` and it blows up, that's why. The modern spelling is `Module.getGlobalExportByName("open")`.

Before we start, obligatory ethics rule reiteration:

> Only instrument software you own or have permission to test.

## A Vault to Crack

We need a victim. Save this as `vault.c`:

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int check_pin(int pin) {
  return (pin * 31 + 7) % 10007 == 1234;
}

int main(int argc, char **argv) {
  char secret[] = {'i' ^ 7, 'r' ^ 7, 'i' ^ 7, 's' ^ 7, 0};

  if (argc != 3) {
    puts("usage: vault <password> <pin>");
    return 1;
  }

  for (int i = 0; i < 4; i++) secret[i] ^= 7;

  if (strcmp(argv[1], secret) != 0) {
    puts("Wrong password");
    return 1;
  }

  puts(check_pin(atoi(argv[2])) ? "Access granted" : "Wrong PIN");
  return 0;
}
```

Compile it and take a guess:

```bash
gcc -o vault vault.c
./vault hunter2 0000
```

```
Wrong password
```

Now pretend you never saw the source. A classic first move is to run `strings vault` and look for anything password-shaped, but you won't find it. The password is scrambled in the binary and only unscrambled in memory, right before it's needed. Lucky for us, memory is exactly where we'll be.

## Eavesdropping with Interceptor

The **Interceptor** API lets you hook a native function (i.e. C/C++ as opposed to Java). You give it an address and up to two callbacks: `onEnter` runs before the function does, and `onLeave` runs right before it returns.

At some point, the vault has to compare our guess to the real password, and in C that usually means `strcmp`. Save this as `hook.ts`:

```ts
const strcmp = Module.getGlobalExportByName("strcmp");

Interceptor.attach(strcmp, {
  onEnter(args) {
    this.guess = args[0].readUtf8String();
    this.secret = args[1].readUtf8String();
  },
  onLeave(retval) {
    console.log(`strcmp("${this.guess}", "${this.secret}") => ${retval}`);
  },
});
```

The arguments arrive as raw pointers, so `readUtf8String()` follows each one to the text it points at. Anything you store on `this` in `onEnter` is still there in `onLeave`, which is handy for matching inputs to outputs.

Launch the vault with the hook in place:

```bash
frida -l hook.ts -f ./vault hunter2 0000
```

Somewhere in the output, you'll find this:

```
strcmp("hunter2", "iris") => 0xffffffff
```

There's our password. We didn't have to understand the scrambling at all; we just waited for the program to undo it for us.

If you aren't sure which function to hook yet, `frida-trace` lets you test several ideas at once. Name the functions you suspect, and it prints each call as it happens:

```bash
frida-trace -i strcmp -i puts -i atoi -f ./vault iris 0000
```

It's a quick way to see what a program calls, and in what order, before you write any code.

## Taking the Wheel with Python

The command line is great for poking around. Once you want to save results, script a whole experiment, or launch the same test a hundred times, it's time to write a client.

This one does more than listen. It also replaces the return value of `strcmp` with `0`, which means "these strings are equal":

```python
import threading

import frida

AGENT = """
Interceptor.attach(Module.getGlobalExportByName("strcmp"), {
  onEnter(args) {
    this.guess = args[0].readUtf8String();
    this.secret = args[1].readUtf8String();
  },
  onLeave(retval) {
    send({ guess: this.guess, secret: this.secret });
    retval.replace(ptr(0));
  },
});
"""

done = threading.Event()


def on_message(message, data):
    if message["type"] == "send":
        print("[agent]", message["payload"])
    else:
        print("[error]", message)


pid = frida.spawn(["./vault", "hunter2", "0000"])
session = frida.attach(pid)
session.on("detached", lambda *args: done.set())

script = session.create_script(AGENT)
script.on("message", on_message)
script.load()

frida.resume(pid)
done.wait()
```

`spawn` starts the vault but pauses it before `main` runs, which gives us time to install the hook. Then `resume` lets it go. Inside the agent, `send()` passes a message out to our `on_message` callback in Python:

```
[agent] {'guess': 'hunter2', 'secret': 'iris'}
Wrong PIN
```

"Wrong PIN" is great news. We gave the wrong password and got past the password check anyway.

### Calling Functions Yourself

There's still the PIN. We could hook `check_pin` and force it to return `1`, but let's find the real answer instead. Frida can _call_ functions inside the target, not just watch them, and `rpc.exports` lets Python ask the agent to do it:

```python
import frida

AGENT = """
const address = Process.mainModule.getSymbolByName("check_pin");
const checkPin = new NativeFunction(address, "int", ["int"]);

rpc.exports = {
  crack(limit) {
    for (let pin = 0; pin < limit; pin++) {
      if (checkPin(pin)) return pin;
    }
    return null;
  },
};
"""

pid = frida.spawn("./vault")
session = frida.attach(pid)

script = session.create_script(AGENT)
script.load()

print("PIN:", script.exports_sync.crack(10_000))

session.detach()
frida.kill(pid)
```

```
PIN: 1008
```

We turned the vault's own code into our brute-force tool, and never had to deal with the math behind it. Let's try both answers, with no Frida this time:

```bash
./vault iris 1008
```

```
Access granted
```

One caveat: finding `check_pin` by name only works because our binary still has its symbols. Real programs often have them stripped out, so you'd find the function's address with a disassembler like [Ghidra](https://github.com/NationalSecurityAgency/ghidra) first. That's the static and dynamic teamwork from earlier.

## Moving to Android with Java.use

Frida is probably best known for its work on mobile apps. Most Android app code is written in Java or Kotlin, so you usually care about classes and methods instead of raw addresses. That's where `Java.use` comes in: give it a class name, and it hands you a wrapper whose methods you can replace.

You'll need a rooted device or emulator running `frida-server`, which the [official Android guide](https://frida.re/docs/android/) walks through. For devices without root, you can repackage an app with [Frida Gadget](https://frida.re/docs/gadget/) instead.

You may wonder: which identifiers does an app read, and when does it start listening? Save this as `privacy.ts`:

```ts
import Java from "frida-java-bridge";

Java.perform(() => {
  const Secure = Java.use("android.provider.Settings$Secure");
  const AudioRecord = Java.use("android.media.AudioRecord");

  Secure.getString.implementation = function (resolver: any, name: string) {
    const value = this.getString(resolver, name);
    send({ api: "Settings.Secure.getString", detail: name });
    return name === "android_id" ? "0123456789abcdef" : value;
  };

  AudioRecord.startRecording.overload().implementation = function () {
    send({ api: "AudioRecord.startRecording", detail: this.getSampleRate() });
    this.startRecording();
  };
});
```

A few things to notice:

- `Java.perform` makes sure our code runs on a thread attached to the Java virtual machine, once the app's classes are available.
- The `$` in `Settings$Secure` is how Java names a class nested inside another one.
- Calling `this.getString(...)` from inside the replacement runs the _original_ method, so the app keeps working.
- `startRecording` has two versions that take different parameters. `overload()` with no arguments picks the one that takes none.

The first hook also lies. [`ANDROID_ID`](https://developer.android.com/reference/android/provider/Settings.Secure#ANDROID_ID) is an identifier that stays the same between launches, so apps can use it to recognize your device. Our app gets a fake one. The second hook reports the sample rate whenever the app starts recording through this API, which is just the sort of thing you'd want to know if you were hunting for [ultrasonic beacons](/blog/ultrasonic-tracking).

### The Android Client

Since Frida 17, the Java bridge is a separate package. The `frida` and `frida-trace` commands still include it, but our own client has to bundle it. Install it next to your script:

```bash
npm install frida-java-bridge
```

Frida's Python package comes with a compiler that handles the bundling. Swap in the package name of the app you're testing:

```python
from collections import Counter

import frida

PACKAGE = "com.example.app"

calls = Counter()


def on_message(message, data):
    if message["type"] == "send":
        event = message["payload"]
        calls[event["api"], event["detail"]] += 1
        print(event["api"], event["detail"])
    else:
        print("[error]", message)


device = frida.get_usb_device()
bundle = frida.Compiler().build("privacy.ts")

pid = device.spawn(PACKAGE)
session = device.attach(pid)

script = session.create_script(bundle)
script.on("message", on_message)
script.load()

device.resume(pid)
input("Use the app, then press Enter to stop.\n")
session.detach()

for (api, detail), count in calls.most_common():
    print(f"{count:>4}  {api}  {detail}")
```

It's nearly the same client as before. The only real differences are that we ask for a USB device and build the agent before loading it. Use the app for a while, press Enter, and you get a tally of everything it asked for.

## What's It Good For?

Now that you've seen the moves, here's where they come in handy:

- **Privacy research**: checking what an app actually collects against what its privacy policy claims.
- **Malware analysis**: grabbing decrypted strings, network addresses, and payloads after the malware has unpacked itself. Please do this in an isolated virtual machine.
- **Penetration testing**: getting past root detection or certificate pinning, so you can test the API behind an app you're authorized to assess.
- **Reverse engineering**: learning how an undocumented format or protocol works by watching the functions that parse it.
- **Debugging**: logging what a closed-source library does when you can't add a print statement.

It has limits, too. You only see the code paths you trigger, hooks slow down functions that get called constantly, and some apps look for Frida and either refuse to run or cloak their activity when they find it.

If you're a developer, there's a lesson here as well. The vault did its checks on a machine we controlled, so its checks were ours to change. The same goes for a mobile app or a web page, which is why you should [never trust the client](/blog/never-trust-the-client).

## TL;DR

1. Static analysis shows what a program might do. Dynamic analysis shows what it did.
2. `Interceptor` hooks native functions, and `Java.use` hooks Java methods.
3. Agents run inside the target. Python clients run outside and collect the results.
4. You can change return values and call functions, not just watch them.
5. If it runs on someone else's machine, they can change how it behaves.

The [Frida docs](https://frida.re/docs/home/) are the best next stop. Until then, pick a program you own, hook something, and see what it's been up to.

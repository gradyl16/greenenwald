---
title: Your Phone's Microphone is a Liability
description: Ultrasonic beacons let advertisers link your TV, laptop, and phone using sounds above the range of human hearing. Here is how they work, and how to build one in 30 lines of Python. What's next in audio tracking?
date: "2026-10-14"
tags: [privacy, tracking, python]
---

Most cross-device tracking relies on things you can at least reason about: logging into the same account on two devices, sharing an IP address, or a browser fingerprint that is (relatively) stable. **Ultrasonic cross-device tracking** (uXDT) is an exception. It uses _sound_ as the identifying signal -- specifically sound pitched just above what most adults can hear.

## The Idea

People usually [can't hear tones above 17 kHz](https://en.wikipedia.org/wiki/Hearing_range), and that drops with age. On the other hand, nearly every speaker and microphone in your life is built to handle audio sampled at 44.1 kHz or 48 kHz, which means they can reproduce and record frequencies [up to ~22 kHz](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem). That leaves a narrow range, around 18 to 20 kHz, that your devices can use but you can't hear.

An ultrasonic beacon encodes a short identifier into that band and plays it alongside something ordinary:

- the audio track of a TV commercial
- a banner ad or video playing in a browser tab
- a speaker mounted in a retail store

Any app on a nearby phone that has microphone access and embeds the right SDK can listen for the beacon, decode the identifier, and report back: _this phone was in the room when that ad played_. Suddenly your TV, your laptop, and your phone are linked to the same person, without a login or a cookie in sight.

## It's For Real

This isn't a hypothetical. In 2015, a company called SilverPush marketed exactly this capability, and in 2016 the U.S. Federal Trade Commission sent warning letters to a dozen app developers whose apps contained its audio beacon code. [A 2017 study by Arp et al.](https://www.mlsec.org/docs/2017a-eurosp.pdf) at IEEE EuroS&P scanned over a million Android apps and found 234 that included the SilverPush listener. Other vendors used similar techniques for in-store "presence detection", rewarding shoppers for walking into a store that was quietly broadcasting a beacon.

Around the same time, [Mavroudis et al. published a broader analysis ](https://www.researchgate.net/publication/315971174_On_the_Privacy_and_Security_of_the_Ultrasound_Ecosystem) of the ultrasound ecosystem at PETS 2017, showing that the beacons could also be abused to de-anonymize users of privacy tools, since a beacon played in a Tor Browser tab can be heard by a phone that knows who you are.

## Building One

The encoding does not need to be sophisticated. The simplest scheme is **frequency-shift keying** (FSK): play one tone for a `0` and a slightly different tone for a `1`, one after the other. Decoding is just as simple: chop the recording into bit-length windows, take a Fourier transform of each one, and check which of the two frequencies is louder.

```python {19-21}
import numpy as np

RATE = 48_000
BIT_SECONDS = 0.05
FREQS = {0: 18_500, 1: 19_500}


def encode(bits: str) -> np.ndarray:
    t = np.arange(int(RATE * BIT_SECONDS)) / RATE
    tones = [np.sin(2 * np.pi * FREQS[int(b)] * t) for b in bits]
    return 0.1 * np.concatenate(tones)


def decode(signal: np.ndarray) -> str:
    n = int(RATE * BIT_SECONDS)
    freqs = np.fft.rfftfreq(n, 1 / RATE)
    bits = ""
    for start in range(0, len(signal) - n + 1, n):
        spectrum = np.abs(np.fft.rfft(signal[start : start + n]))
        power = {b: spectrum[np.argmin(np.abs(freqs - f))] for b, f in FREQS.items()}
        bits += "1" if power[1] > power[0] else "0"
    return bits


beacon = encode("1011001110001111")
room = beacon + 0.3 * np.random.randn(len(beacon))
print(decode(room))
```

Running it prints the original identifier:

```
1011001110001111
```

Notice that the "room" adds random noise with three times the amplitude of the beacon itself, and the decoder still recovers every bit. Noise is spread across the whole spectrum, while the beacon's energy is concentrated in exactly the two frequencies the decoder is looking at. That is what makes these beacons practical: they can be quiet, short, and buried under whatever else is playing.

Real beacons add the parts this toy leaves out, like a preamble so the listener knows where a message starts, and error correction to survive cheap speakers and echoey rooms. The core trick is the same.

## Defending Against It

The good news is that the platforms have caught up a fair amount since 2017:

| Platform | Protection                                     | Since |
| -------- | ---------------------------------------------- | ----- |
| Android  | Background apps cannot (easily) record audio   | 9     |
| iOS      | Indicator shown while the microphone is in use | 14    |
| Android  | Indicator and system-wide microphone toggle    | 12    |

In practice, that means:

- **Background microphone limits.** Since Android 9, apps in the background can no longer record audio, which (perhaps temporarily) thwarts the "always listening" model these SDKs relied on.
- **Privacy indicators.** iOS 14 and Android 12 both show an indicator whenever an app is using the microphone, so a game that is listening while you watch TV is at least visible.
- **Permission hygiene.** The simplest defense is still the best one: an app that has no business recording audio should not have microphone permission. Check your permission settings every so often; you may be surprised.

## They Can Still Hear You

The bigger lesson is that _any_ shared physical medium can become a tracking channel. Sound, light, Bluetooth, and Wi-Fi signals all leak across device boundaries, and the browser's careful cookie partitioning does nothing to stop a phone from listening to the room. The real-world use of audio tracking begs the question: how else might our private lives be listened in on?

### I Said "Hear Ye", Not Siri!

There are a variety of feasible alternative attack vectors with the advent of the modern always-on microphone. In 2022, [Ahmed et al. study](https://www.usenix.org/system/files/sec22-ahmed.pdf) the privacy implications of voice assistants, like Siri or Alexa, finding that **up to a minute** of captured audio can be erroneously uploaded to the cloud based on _accidental triggers_. Right around then, [another work](https://moosec.org/data/schoenherr-22-accidental.pdf) explored these accidental triggers in depth. They designed a tool that intentionally generated accidental triggers, finding well over 300 working phrases.

### Alexa, Order a New Air Frier

Okay, well it's no big deal if it's just an accident. Surely, our megacorpo buddies wouldn't dare take advantage of our conversations with their super convenient and suspiciously priced smart devices -- right? Unfortunately, [Iqbal et al. showed us in 2023](https://dl.acm.org/doi/epdf/10.1145/3618257.3624803) that Bezos might not be our bestie after all. Their experiments show that smart speakers collect interaction data towards inferring user interests for the purposes of targeted advertising, finding that bidders pay _up to 30 times as much_ as they would have without these tips. Crucially, these practices are not apparent in their privacy policies. I guess he's not inviting us to the dinner party, after all.

## Where We Go From Here

All of this research paints a pretty clear (and bleak) picture: the less privacy you have, the more money they make. Your best bet is to stay vigilant, always practicing the principle of least privilege. Remember, not having the right to privacy because you have nothing to hide is analagous to not having freedom of speech because you have nothing to say. Protect your autonomy.

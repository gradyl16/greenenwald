---
title: Never Trust the Client
description: Most web vulnerabilities come down to trusting input that an attacker controls. A practical tour of validation, injection, XSS, cookies, and authorization checks, with examples in TypeScript.
date: "2026-12-30"
draft: false
tags: [web security, typescript]
---

If I had to boil secure web development down to one rule, it would be this: **never trust the client**. Everything that arrives at your server, including form fields, query strings, headers, cookies, and JSON bodies, was sent by a program the user controls. The browser is just the most polite one.

Most of the classic web vulnerabilities are variations on that single mistake. Let's walk through the big ones.

## Validate on the Server

Client-side validation is a user experience feature — that's it!. It tells honest users they typed their email wrong. It does nothing to stop someone sending a malicious request with `curl`, or any other client for that matter.

Validate every input on the server against a strict schema. Here is what that looks like in a Nuxt server route using [Zod](https://zod.dev):

```ts
import { z } from "zod";

const Comment = z.object({
  postId: z.string().uuid(),
  body: z.string().trim().min(1).max(2000),
});

export default defineEventHandler(async (event) => {
  const comment = await readValidatedBody(event, Comment.parse);
});
```

Zod is doing all of the heavy lifting under the hood; all we need to know is that this code enforces well-defined characteristics on any comments posted to our hypothetical site. One should almost always prefer an **allowlist** (what input is allowed to look like) over a denylist (what it isn't allowed to contain). Attackers are much more creative than any list of bad characters.

## Injection: Keep Data Out of Code

Injection happens when user input ends up interpreted as code. SQL injection is the famous example:

```ts
// vulnerable: the input becomes part of the query
db.prepare(`SELECT * FROM users WHERE name = '${name}'`);

// safe: the input is sent separately as data
db.prepare("SELECT * FROM users WHERE name = ?").bind(name);
```

With a name like `' OR '1'='1`, the first query returns every user. With **parameterized queries**, also known as **prepared statements**, the database never parses the input as SQL, so there's nothing to escape and nothing to get wrong. The same idea applies to shell commands (pass argument arrays, never build a command string) and anywhere else input meets an interpreter.

### Cross-Site Scripting

XSS is essentially a JavaScript injection attack. There is an interesting history behind why it has such a misleading name, explained quite well in [this video](https://www.youtube.com/watch?v=mKAWpFdVcPY) by LiveOverflow. If an attacker can get their own `<script>` into a page another user views, it runs with that user's session. There are a lot of nasty things that an attacker can do with this capability.

Modern frameworks help a lot here. In Vue, `{{ comment.body }}` is escaped automatically, so markup shows up as text. The escape hatch is `v-html`, which renders raw HTML. If you ever need it for user content, sanitize it first with a library like [DOMPurify](https://github.com/cure53/DOMPurify).

A **Content Security Policy** adds a second layer. It specifies which scripts are disallowed execution on a page, adhering to a set of patterns and rules defined by the policy. An HTTP header like `Content-Security-Policy: script-src 'self'` tells the browser to refuse inline scripts and scripts from other origins, so even a successful injection has a hard time running. These policies can get insanely complex, but a simple one suffices to stifle many serious attacks.

## Cookies and CSRF

Session cookies deserve a few attributes every time:

- `HttpOnly` so JavaScript (including injected JavaScript) can't read them
- `Secure` so they are only sent over HTTPS (i.e. they are encrypted over the wire)
- `SameSite=Lax` (or `Strict`) so other sites can't make requests that carry them

That last one is the main defense against **cross-site request forgery**, where a malicious page tricks your browser into sending an authenticated request to another site. With `SameSite=Lax`, cross-site `POST` requests arrive without the cookie. It's also why state-changing actions should never happen on a `GET`.

### The Cross-Site Reading Dilemma

What happens if you allow a website to read the responses of cross-site requests in JavaScript? Perhaps you may wish to take a minute and ponder this before reading on.

Let's think about this with a simple example. Alice has an account with Bob's Big Bank, which obviously contains sensitive financial information. Assuming a threat model wherein a user is visiting a malicious website, the attacker may trigger a cross-site request that may have her session cookie(s) attached. Since the request appears as authenticated, Bob's Big Bank forks over the response with no qualms. This enables our adversary to exfiltrate transaction history, balances, account numbers, and more.

Okay, so we don't want that. The first line of defense against this is the **Same-Origin Policy (SOP)**. This mechanism disallows JavaScript from reading the responses of cross-site requests, thwarting any exfiltration attempts by a third party. Yay! We've solved a scary problem. However, no solution is perfect: what if a site needs to access a third party resource that it trusts?

This is where **Cross-Origin Resource Sharing (CORS)** comes in. By setting a few headers, a website can request to read third party content. The trick is that the resource owner sets a policy that defines which sites are authorized to access their desired resources. While CORS is not a new mechanism by any stretch of the meaning, there are still many Web servers that are not "CORS-aware".

## Check Authorization on Every Request

Authentication answers "who are you?" Authorization answers "are you allowed to do _this_?" A surprising number of breaches come from getting the second one wrong.

The common version is an **insecure direct object reference**: a route like `/api/invoices/1042` that checks you're logged in, but not that invoice 1042 is yours. Change the number, read someone else's invoice. Every handler that touches a resource should confirm the current user owns it or has access to it, on the server, every time. Hiding the button in the UI is not access control. Security through obscurity is never a good solution.

## TL;DR

1. Treat every request as hostile until validated.
2. Keep data and code separate.
3. Let the framework escape output, and be suspicious of escape hatches.
4. Lock down cookies.
5. Check permissions on the server, per resource.

The [OWASP Top 10](https://owasp.org/www-project-top-ten/) is a great next stop if you want the longer list.

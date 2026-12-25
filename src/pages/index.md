---
layout: "@layouts/Layout.astro"
---

# Welcome, lovely creature.

Purrblish is a somewhat flexible, somewhat opinionated, somewhat minimal webserver designed to host _your_ favorite static websites. Unlike your regular boring old HTTP server, Purrblish also offers you a nice set of simple HTTP APIs to deploy your content without too much of a headache.

How simple, you ask? Well, making everything in the current directory your new website content can be as simple as this one-liner:

```bash
tar -c . | curl -u "_:$PASSWORD" -T - https://example.com
```

But of course, Purrblish also has you covered if you want to update a single file or do a complex delta-update.

To get an overview of why this project is the way it is, what the project's goals are, but also what some of the project's anti-goals are, check the [dedicated Philosophy page][docs-philosophy].

## Get started

If you run a server and want to learn how to set up your own instance of Purrblish, check out [the hosting docs][docs-host]. If you are a web developer who wants to publish your content on an existing Purrblish instance, [the publishing docs are your perfect starting point][docs-publish].

&lt;advertisement&gt;I, the maintainer of Purrblish, also run <a href="https://purrblish.host" target="_blank">purrblish.host</a>, a small hosting service in early access. It is **not open to everyone**: I am somewhat picky about the kinds of content I want to host. It is mainly intended for lovely creatures who cannot run their own server, or only run one to host their website. If that sounds like you, check out <a href="https://purrblish.host/join/" target="_blank">how to join</a>. 🧡&lt;/advertisement&gt;

## Code and contributions

Contributions of any kind are more than welcome. However, I ask you to please check out [the contribution docs][docs-contribute] before doing anything else.

[docs-contribute]: /contribute/
[docs-host]: /host/
[docs-philosophy]: /philosophy/
[docs-publish]: /publish/

---
layout: "@layouts/Layout.astro"
---

# Welcome, lovely creature.

Purrblish is a somewhat flexible, somewhat opinionated, somewhat minimal webserver designed to host _your_ favorite static websites. Unlike your regular boring old HTTP server, Purrblish also offers you a nice set of simple HTTP APIs to deploy your content without too much of a headache.

How simple, you ask? Well, making everything in the current directory your new website content can be as simple as this one-liner:

```bash
tar -c . | curl -u "_:$PASSWORD" -T - https://example.com
```

But of course, Purrblish also has you covered if you want to update a single file or do a complex delta- pdate.

To get an overview of why this project is the way it is, what the project's goals are, and also what some of the project's anti-goals are, check the [dedicated Philosophy page][docs-philosophy].

## Get started

If you run a server and want to learn how to set up your own instance of Purrblish, check out [the hosting docs][docs-host]. If you are a web developer who wants to publish your content on an existing Purrblish instance, [the publishing docs are your perfect starting point][docs-publish].

&lt;advertisement&gt;If you want to Purrblish something but you do not want to run your own server, check out <a href="https://purrblish.host" target="_blank">purrblish.host</a>, the early-access and request-to-join hosting service run by me, the maintainer of Purrblish. No pressure, though. I won't be disappointed if you go somewhere else, I promise. 🧡&lt;/advertisement&gt;

## Code and contributions

Please check out [the contribution docs][docs-contribute] before doing anything else.

The code for Purrblish is open to contributions on GitHub: [the main host repo is at `purrblish/host`][github-host], the little [deployment CLI tool is at `purrblish/cli`][github-cli], and this website with all documentation is at [`purrblish/docs`][github-docs].

These GitHub repositories are mirrors of ones on my private Forgejo instance, but issues and pull requests on GitHub are welcome. I would love to accept PRs and issues on other instances like Codeberg, but at the moment, handling multiple communication channels is a bit of a hassle. If you'd rather not use GitHub, feel free to [reach out to me via email][sky-mail] and we'll make it work.

[docs-contribute]: /contribute/
[docs-host]: /host/
[docs-philosophy]: /philosophy/
[docs-publish]: /publish/
[github-cli]: https://github.com/purrblish/cli
[github-docs]: https://github.com/purrblish/docs
[github-host]: https://github.com/purrblish/host
[sky-mail]: mailto:sky@purrblish.com

---
layout: "@layouts/Layout.astro"
---

# Welcome, human.

`purrblish` is a somewhat flexible, somewhat opinionated, somewhat minimal webserver designed to host _your_ favorite static websites. Compared to any regular boring old HTTP server, `purrblish` also offers you a nice set of simple HTTP APIs to deploy your content without too much of a headache.

How simple, you ask? Well, to make everything inside the current directory your new website content, it could be as simple as this one-line CLI command:

```bash
tar -c . | curl -A "_:$PASSWORD" -T - https://example.com/
```

## Get started

blah blubb.

---
layout: "@layouts/Layout.astro"
title: "Non-standard behavior"
---

# Non-standard behavior

To make building and running sites a bit easier, Purrblish has some behavior that regular webservers would not.

## File handling

- If a request results in nothing being found, Purrblish tries to serve the `/404.html` in the deployment's root directory as an error page.
- Purrblish ships [a small list of default file-extension to `Content-Type` header mappings][known-content-types]. Anything unknown to Purrblish will gets `Content-Type: application/octet-stream`, and an additional `X-Content-Type-Options: nosniff` header. [Use custom headers][docs-publish-custom-headers] to define your own content types if needed.

## Routing

- If a request is made for a file that doesn't exist, but the name matches a directory, the client gets a 302 redirect to that directory. As an example: a `GET /philosophy/non-standard-behavior` would result in a redirect pointing to `/philosophy/non-standard-behavior/`. Some servers just serve an `index.html` file or similar out of that directory, but that can break relative URLs inside that page. To avoid that pitfall, Purrblish redirects instead.
- Only `index.html` is served as an index file. No `index.htm`, no other guessing.

## Caching

- All resources get an automatic `ETag` header. It's a strong ETag containing the BLAKE3 hash of the file contents.
- The default `Cache-Control` header is set to `public, max-age=0, must-revalidate` for all files. That means that browsers will _always_ check in with the server to see if there's a new version. This means that visitors will never see a stale page, such as an outdated blog index. If you have assets you want to cache without revalidation, you can set [a custom `Cache-Control` header][docs-publish-custom-headers].

[docs-publish-custom-headers]: /publish/custom-headers/
[known-content-types]: https://github.com/purrblish/host/blob/main/src/content_type.rs

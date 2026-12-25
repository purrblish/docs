---
layout: "@layouts/Layout.astro"
title: "Redirects"
---

# Server-side redirects

By placing a `purrblish.redirects.json` file in the root of your deployment, you can set up server-side redirects.

Redirect rules are evaluated _at the end of processing a request_. This means that if Purrblish finds a file to serve to the user, redirect rules will _not_ be evaluated. The redirects manifest is a JSON file with an array as its root element, containing objects, each with a `source`, `destination`, and an optional `code`.

## Example

```json
[
  {
    "source": "/blog/*",
    "destination": "/posts/:splat"
  },
  {
    "source": "/chat",
    "destination": "https://chat.example.com/"
  },
  {
    "source": "/old-page/",
    "destination": "/new-page/",
    "code": 301
  }
]
```

## URL matching

- Redirects are evaluated _last_ - existing files will be served if available.
- The first rule that matches wins.
- Without a `*`, the `source` has to match the whole path. A slash at the end makes no difference: `/old-page` also matches `/old-page/`.
- A `*` is only allowed once, at the very end. It matches the rest of the path, and `:splat` in the destination is replaced with it. `/blog/*` also matches `/blog` itself.
- The query string of the request is carried over, unless the destination already has a `?` or `#`.

## Status code

If no `code` is set, the redirect gets served with a `302 Found` status, making it temporary. All redirect HTTP status codes are supported:

- [`301`][mdn-301]
- [`302`][mdn-302]
- [`303`][mdn-303]
- [`307`][mdn-307]
- [`308`][mdn-308]

Astute readers may notice that "all" was a lie, because the [`300 Multiple Choices`][mdn-300] redirect isn't supported. Fair enough, but I don't think that's common. :)

[mdn-300]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/300
[mdn-301]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/301
[mdn-302]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302
[mdn-303]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/303
[mdn-307]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/307
[mdn-308]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/308

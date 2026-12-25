---
layout: "@layouts/Layout.astro"
title: "Custom headers"
---

# Custom HTTP response headers

By placing a `purrblish.headers.json` file in the root of your deployment, you can customize response headers.

You can customize almost all headers, so you can, for example, set custom `cache-control` headers, but you can also set a custom `content-type` if needed. The JSON file should be a nested object, where the keys are filename glob patterns, and each value should be an object with one or more headers.

Header name capitalization is normalized internally, but I recommend using all-lowercase header names so you don't confuse yourself. Your custom headers will always have precedence over default headers set by Purrblish.

## Example

```json
{
  "*.html": {
    "cache-control": "no-cache"
  },
  "/__generated__/*": {
    "cache-control": "public, max-age=31536000, immutable"
  },
  "/downloads/*": {
    "content-disposition": "attachment"
  }
}
```

This example ensures that HTML files are always revalidated, makes browsers download files in the `/downloads` directory, and lets browsers cache files in the `__generated__` directory forever.

## Glob patterns

- Patterns generally match the Unix shell style of glob patterns.
- Patterns match files inside the deployment, not URLs. For example, the rule for the page at `/blog/` is one that matches `blog/index.html`.
- A pattern without a slash matches the file name, in any directory: `*.html`, `robots.txt`.
- A pattern with a slash matches the whole path from the top of the site: `/index.html` is only the top-level one, `/assets/*` is everything below `assets`.
- `*` matches any run of characters, including slashes. `?` matches one character, `[abc]` one of a set.

## Behavior with partial updates

The headers manifest is stored as a core property of each deployment, and re-evaluated whenever needed. In less confusing terms:

- Pushing a new headers manifest will update all already deployed files, and
- pushing a new file matching an already existing headers manifest will apply the existing header rules.

## Deleting custom headers

You cannot send a `DELETE /purrblish.headers.json` request since the headers manifest isn't a real file that gets stored in the deployment. Instead, send an empty JSON object to the server, for example via

```bash
curl -X PUT -d "{}" $ROOT/purrblish.headers.json
```

## Blocklisted headers

The following headers cannot be set in a headers manifest:

- `connection`
- `content-length`
- `keep-alive`
- `set-cookie`
- `set-cookie2`
- `te`
- `trailer`
- `transfer-encoding`
- `upgrade`

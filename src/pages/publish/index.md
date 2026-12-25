---
layout: "@layouts/Layout.astro"
title: "Publishing"
---

# Publishing to Purrblish

Purrblish offers several ways of getting your content online, depending on how fancy and efficient you want to get:

1. Use the Purrpush CLI tool, a little helper designed to be as efficient as possible. Also available as a ready-made CI action for Forgejo Actions and GitHub Actions!
2. Package your entire content into a `.tar` archive and send that to the server.
3. Build your own thing based on the HTTP API.

I would encourage you to use the Purrpush CLI for most cases, but it's really up to you.

### A note: the deployment URL

This documentation uses `https://example.com` as the URL. In general, Purrblish is designed so that you use your actual site as the deployment target. That is, if I want to update the contents of this site, I would push to `https://purrblish.com`. However, this might be an issue if you're deploying a site to Purrblish for the first time and you haven't updated your DNS records yet.

A Purrblish instance can offer a special "deployment host" that takes the site's hostname as the first path segment. For example, I could also deploy this site by pushing to `https://calico-deploy.purrblish.host/purrblish.com/`. Using the deployment host can be a good way to push your content before making the site live. Do note, however, that setting up a deployment host is optional, so some instances might not support it!

## Purrpush CLI tool and CI action

Purrpush is a small command-line tool designed to make publishing content easy and quick. Official builds are available for Linux, macOS, and Windows. Even though it is just a CLI tool and there is no UI yet, I hope it's easy enough to use for most static site authors for now, and I plan to work on better tooling in the future! Check [the dedicated documentation page][docs-purrpush] for installation instructions and detailed usage information. There are a few switches you can adjust to customize the behavior, but in short, deploying a site via the Purrpush CLI tool is as easy as

```bash
purrpush \
  --source dist/ \
  --url https://example.com \
  --password $PASSWORD
```

This will only update the files that need updating, and it will also take care of deletions. You can customize which files get skipped by writing a `.purrignore` file that works like the `.gitignore` file you might be familiar with. In addition, the tool automatically builds and uploads brotli-compressed versions of assets where it makes sense, like big CSS and JavaScript files.

A [CI action that works with Forgejo Actions and GitHub Actions][purrpush-deploy-action] is also available, which automatically downloads Purrpush and runs it however you want.

## Package the entire site as a `.tar`

If your site is relatively small and you do not care about uploading as little as possible, you can use a `.tar` archive and an HTTP CLI tool of your choice to upload the archive. Your Purrblish password gets passed to the server as the password of HTTP Basic Authentication, and if you use the `PUT` HTTP method, your entire site gets replaced. As an example, to make everything inside the current directory your new website, you can use:

```bash
tar -c . | curl -u "_:$PASSWORD" -T - https://example.com
```

This also works on Windows in a Terminal: just replace `tar` with `tar.exe` and `curl` with `curl.exe`. Note that not all CLI flags might be available on Windows, but the example above works in my tests!

**Tip**: Do not use `tar -c dist/` if you only want to send the `dist` folder! Doing so will actually push the `dist` folder itself as the root directory of the upload, so your site would be live at `https://example.com/dist/`, which is probably not what you want. Instead, go for `tar -C dist/ -c .` - which will first change _into_ the `dist` directory and then upload that. :)

## Direct HTTP API usage

If you only want to upload, update, or delete a single file, or if you want to build your own, more complex tooling to upload content, the Purrblish server offers a more advanced HTTP API. It allows you to inspect the current state of the deployment and offers some mechanisms to update only what you want. Check [the dedicated documentation page][docs-api] for details. This page is already long enough. :)

## A note: pre-compressed assets

Purrblish does not do on-the-fly compression of assets like CSS or JavaScript files. If you use the Purrpush tool, compression gets handled by default, but if you build your own archive or upload tool, compression is your responsibility. Luckily, it's easy!

The server supports three alternate encodings: brotli, zstandard, and gzip. To provide pre-compressed assets, simply upload the compressed version with the original file name plus the file extension `.br`, `.zst`, or `.gz` respectively. For example, if you upload a file `main.css`, you can also upload `main.css.br`, and the server will automatically serve the compressed version if the browser requests it. If you push a file with one of those extensions but there is no matching base file, the file will simply be treated as a normal upload, and no automagic alternate encoding handling is done.

If you use [custom response headers][docs-response-headers], headers for the base file will be used when serving pre-compressed assets. That is, if you have a custom header for `meow.txt`, and the browser requests the brotli-compressed version of that file which you uploaded as `meow.txt.br`, the header rule matching `meow.txt` will be used.

Deleting the base version of a file does not automatically delete its pre-compressed versions. You have to take care of that yourself.

[docs-api]: /publish/http-api/
[docs-purrpush]: /publish/purrpush/
[docs-response-headers]: /publish/response-headers/
[purrpush-deploy-action]: https://github.com/purrblish/deploy-action

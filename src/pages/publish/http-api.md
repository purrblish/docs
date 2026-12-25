---
layout: "@layouts/Layout.astro"
title: "HTTP API"
---

# HTTP API

Purrblish offers a relatively simple HTTP API that still allows you to do everything from simply uploading a whole archive to writing your own delta-update logic.

## General notes

These are some general points worth knowing. Please also read the note about the alternate deployment host on [the publish overview page][docs-publish-index], which also applies to all routes on this page.

### Authentication

All routes on this page require authentication. This is done simply via HTTP Basic Auth, where the username is ignored and only the password is matched. As such, you can use a wide range of HTTP clients without too much hassle. :)

### CORS

All deploy API endpoints have CORS headers in their responses, and they also respond to CORS preflight requests. This allows creating browser-based tooling for uploading or managing content.

### Directories

You don't have to care about creating or deleting directories. It's fine to `PUT /new/nested/structure/index.html`, even if none of those folders ever existed - the server will create them for you. Likewise, if you `DELETE /new/nested/structure/index.html`, the server will clean up empty directories.

### Deployment ETags and conflict management

Any successful deployment request will contain an `ETag` response header with a millisecond Unix timestamp and a random hex bit, like `1798169827071-41b9c314`. Likewise, the same `ETag` will be set as a response header to a `GET /purrblish.state.json`, and the value will be included in the `revision` field of the responding JSON.

If you are concerned about state changing while you are mid-deployment, for example during delta-updates, you can send your deployment request with the last known deployment ETag in an `If-Match` request header. If something else has deployed your site in the meantime, and the ETag in your request does not match the currently deployed revision, the server will respond with a [`412 Precondition Failed`][mdn-412] error response and not apply your changes.

### Upload size limits

Some instances might have a limit on the maximum upload size. If you exceed that, the server might respond with a [`413 Content Too Large`][mdn-413] error response. If you see that, you have to split the upload into multiple smaller batches. Generally, I recommend pushing new files first, then changed files, and delete old files last. This will reduce the amount of breakage a user could be exposed to.

### Error handling

In general, successful deployment requests should respond with a `204 No Content` status code. If something goes wrong, the server responds with an error:

- `400`: The uploaded archive or something within it is malformed or invalid. The response body will contain details.
- `401`: The password provided was invalid.
- `403`: The site you're trying to deploy to exists, but deployments are disabled for this site.
- `404`: The site you're trying to deploy to isn't known by the host.
- `409`: Another deployment to the same site is currently running, or the state is completely empty, so partial deployments can't be applied. In that case, please do a full-site deploy first by pushing an archive.
- `412`: There has been a deployment conflict, see above.
- `413`: The uploaded archive is too large, see above.

## Full-site deploy

The simplest case is a `PUT /` with a `tar` body, which replaces the whole site contents. Previous contents not stored in the archive will be dropped. Header rules and redirects not in the archive will be dropped as well. The request body has to be a plain `tar` archive, compression is currently _not_ supported.

## Pushing a single file

To upload a single file, send a `PUT` request with the target path. For example, if you want to upload `meow.txt` into the site's root, send a `PUT /meow.txt` with the file contents in the body. Do also note the section about pre-compressed assets on [the publish overview page][docs-publish-index].

If you `PUT /purrblish.headers.json` or `PUT /purrblish.redirects.json`, the configuration changes will be applied, but the file won't actually be available for downloading, ever.

You cannot upload a file named `purrblish.state.json`, or any file with a name ending with `.purrmeta`. Those files are used to track the state of a deployment and things like response headers, so uploading those would confuse the server a bit.

## Deleting a single file

To delete a file, send a `DELETE` request with the path of the file to be deleted. For example, if you want to delete the `meow.txt` file uploaded above, simply send a `DELETE /meow.txt`. Note that pre-compressed variants of the file will _not_ be automatically deleted with it.

## Pushing a partial update

If you push a `tar` body via `PATCH /`, a partial update will be applied. Existing files in the deployment will be overwritten with files contained in the archive, and new files will be added as well.

Currently deployed files which are not contained in the archive will not be touched, and not deleted. To delete files via a partial update, place a `purrblish.delete.json` file into the root of the archive. This file should contain a JSON array with full file paths to be deleted, relative to the deployment root. For example:

```json
[
  "assets/blog/unflattering-cat-picture.webp",
  "blog/this-was-a-bad-idea/index.html",
  "blog/why-dogs-are-better-than-cats/index.html"
]
```

## Getting the current deployment state

Any authenticated `GET /purrblish.state.json` will be answered with a JSON document outlining the current deployment state, something like this:

```json
{
  "revision": "1797973023126-5063fe33",
  "headers": {
    "*.html": {
      "cache-control": "no-cache"
    },
    "/__generated__/*": {
      "cache-control": "public, max-age=31536000, immutable"
    },
    "/downloads/*": {
      "content-disposition": "attachment"
    }
  },
  "redirects": [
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
  ],
  "files": {
    "index.html": {
      "hash": "ae7bdcde78ec14ba587a5d92adfae26b22794c7be4e598223d7aecb81a44c04a",
      "size": 585,
      "modified": "2026-12-25T03:55:05Z"
    },
    "secret-knowledge/meowing-at-your-kitten.txt": {
      "hash": "6acb96c21a7c38f43fc4dd273c3eafce851cadbbcb50bcf575cd621a44f14db4",
      "size": 8947,
      "modified": "2026-12-25T03:37:14Z"
    }
  }
}
```

The `revision` key contains the current deployment revision id, which can be used to avoid conflicts during partial updates. The `headers` key contains a full copy of the currently deployed [response headers manifest][docs-response-headers]. Likewise, the `redirects` key contains a full copy of all [deployed redirect rules][docs-redirects].

The `files` key contains a nested object for all deployed files. Each key is the full path to the file, including the filename. In each entry, you will find the current BLAKE3 content hash, the file size in bytes, and an RFC 3339 timestamp indicating when the file was last modified.

[docs-publish-index]: /publish/
[docs-redirects]: /publish/redirects/
[docs-response-headers]: /publish/response-headers/
[mdn-412]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/412
[mdn-413]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/413

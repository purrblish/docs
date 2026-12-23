---
layout: "@layouts/Layout.astro"
title: "Project philosophy"
---

# purrblish' philosophy

// todo

## Future plans

I have a few ideas of features I totally see fit for the project and I am most likely going to implement as time allows.

### Compressed `.tar` uploads

At the moment, the batch upload only accepts uncompressed plain `.tar` archives. That's probably not horrible, but there also isn't a good reason not to allow some compression algorithm.

It's unlikely I'll add support for all possible compression algorithms, but a common one like GZip should be feasible.

### Internationalization

While purrblish can't do a lot of work to support web developers in making their site accessible to a wide audience, a very common pattern for static site builders is to build different internationalizations of content into root-subfolders based on a locale or region code, like `/en/` or `/de-CH/`.

Site authors could be able to specify the available locales by mapping language codes to directory names. The purrblish server could then read the browser's [`Accept-Language` header][mdn-accept-language] on the index path (`/`) only and redirect the client to the prefered available language.

### Web-based tooling

// todo

## Maybe

// todo

## Anti-goals

// todo

[mdn-accept-language]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language

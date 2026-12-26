---
layout: "@layouts/Layout.astro"
title: "Project philosophy"
---

# Purrblish's philosophy

Purrblish is a project that grew out of a [personal frustration with my old way of hosting and deploying static sites][personal-blog-post]. It's designed to fit a specific set of use cases and nothing more. Since this is a solo-dev project for now, I decided to keep the scope limited so I actually have a chance of maintaining the codebase in the future.

These are some of the core principles I set up:

- People should be able to publish an entire site, but also update single files without the need for extra tooling. Simple HTTP queries with PUT and DELETE methods are more than enough.
- Authentication should be a simple HTTP Basic Auth. There should be no dependency on DNS or anything else.
- There shouldn't be any dependency on git or any other underlying distribution channel.
- Most work, like looking up headers, should be done at deployment time, not during serving time, to make the system as efficient as possible.
- Custom headers and basic redirects should be part of the deployment and _not_ part of the server config.

It's worth noting that some of those requirements also stem from me hosting sites _for other people_, and I want them to be able to manage as much as possible without involving me. And ultimately that's what I built. Purrblish does not try to be a jack-of-all-trades tool, and there are good feature ideas I am unlikely to ever make part of the scope, just because I don't feel comfortable maintaining them in the long term.

### Similar projects

Unfortunately, there aren't that many comparable projects because hosting static pages is quite uncool. Well, not really, but most people are probably fine just dumping files into a directory on a server with `rsync` or `sftp` or whatever.

However, I do want to mention [`git-pages`][git-pages], a project that started as a Codeberg project but is now a very feature-complete static page hoster you can deploy on its own. It does much more than `Purrblish` will ever do, and it does some things better. It also _doesn't_ do some things, like uploading single files without involving `tar` or other archive formats, which was a hard requirement for me.

The `git-pages` project started after I already had a fairly good idea of what I wanted to do, but I highly encourage you to look at it before you consider deploying Purrblish. For me, `git-pages` does a few things in a way I don't like, and my opinions are kinda contradictory to what `git-pages` wants to do, so I decided to continue on my own. However, it has a much more solid community around it - and, again, do note that Purrblish is a one-person project. Don't rely on Purrblish unless you need to!

## Future plans

I have a few ideas of features that I think fit the project well and that I'm most likely going to implement as time allows.

### Compressed `.tar` uploads

At the moment, the batch upload only accepts uncompressed plain `.tar` archives. That's probably not horrible, but there also isn't a good reason not to allow some compression algorithm.

It's unlikely I'll add support for all possible compression algorithms, but a common one like GZip should be feasible. Maybe `.zip` support as well, which would help Windows users, but would be a bit more work.

### Internationalization

While Purrblish can't do much to help web developers in making their site accessible to a wide audience, a very common pattern for static site builders is to build different internationalizations of content into root subfolders based on a locale or region code, like `/en/` or `/de-CH/`.

Site authors could specify the available locales by mapping language codes to directory names. The Purrblish server could then read the browser's [`Accept-Language` header][mdn-accept-language] on the index path (`/`) only and redirect the client to the preferred available language.

### Web-based tooling

Purrblish responds with valid CORS headers to all of its deployment endpoints. This means it's quite trivial to build in-browser tooling for people to deploy things and even build simple content directly in a browser.

Most notably, I want to build a simple "upload this directory" web UI, and I have a fairly good implementation plan. However, shipping this to the world is currently blocked on some in-browser work at Mozilla, which I'll wait for before launching the web UI. :)

Secondly, I want to build a simple site generator in-browser that works as a replacement for Linktree and similar services. Ultimately it's just a simple page with some links and basic customization, and that's a really good starting point for some creation tooling.

## Maybe

Some things I had in mind that I would consider in scope, but haven't yet decided on.

### Password-authenticated websites

Giving users the ability to password-protect whole websites or even just directories might be useful in some cases. Especially during early development, folks might want to limit their sites' visibility. I have not yet decided if I want to do that, and if so, how.

## Anti-goals

This will be a list of things I am very unlikely to implement.

### Any kind of support for _building_ sites or adjusting content

Purrblish and its API will always just receive ready-to-serve content. They will never do any content transformation on their own. There are absolutely valid use cases, like maybe having a placeholder `[[comments]]` in some HTML pages and having that auto-filled based on a JSONfile that gets updated, but this never ends well. It will add too much code complexity inside the project, and ultimately, external tools can do a better job.

### Server-side code/workers

Similar to the above, but not quite the same. Cloudflare Pages, Netlify, etc all support deploying Wasm code or similar scripts as "workers" to generate content at runtime. This is appealing, and even I would have some use cases for something like this, but implementing it is painful and a lot of work.

Maybe, in the future, I might add support for deploying another runtime next to Purrblish to make some more use cases work, but not any time soon.

[git-pages]: https://codeberg.org/git-pages/git-pages
[mdn-accept-language]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language
[personal-blog-post]: https://overengineer.dev/blog/2026/12/26/static-site-hosting/

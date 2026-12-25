---
layout: "@layouts/Layout.astro"
title: "Hosting"
---

# Hosting

Hosting Purrblish yourself hopefully shouldn't be too hard. You can either run a static binary yourself, or use an OCI container in a runtime of your choice, like Docker. Purrblish is fairly self-contained, but it does _not_ do any TLS termination. In production, you need to put it behind a reverse proxy. Both nginx and Caddy work and I have used both successfully in production. Caddy has better support for automatic TLS certificate generation via Let's Encrypt, so I'd recommend that.

## Download and install

The current version is `26.12.0`. After getting the server up and running, [check out the Site configuration docs][docs-site-config] to learn how to set up individual websites.

### Recommended: Docker Compose

The recommended way to deploy Purrblish in production is via Docker, ideally Docker Compose, since that's an environment I can control very well and thus offer the best support. The other options are documented here, but you're pretty much on your own. A Docker Compose example [is available here][docker-compose-example], which should get you going.

Assuming you have no other web servers running on the machine:

1. `git clone https://github.com/purrblish/docker-compose-example.git purrblish`
2. `cd purrblish`
3. `chown -R 10001:10001 webroot`
4. `docker compose up -d`

If you have other servers running, you have to adjust your setup because Caddy won't be able to listen on ports `80` and `443`.

### Plain Docker and other container runtimes

An Alpine-based container image for Linux amd64 is available as:

- `docker.io/purrblish/host`
- `ghcr.io/purrblish/host`

The `latest` tag always points to the latest stable release. Individual version tags, like `26.12.0`, are also available. The `develop` tag always points to the current `main` development sources.

The container exposes port `8080` and listens on `[::]` by default. The binary is located at `/app/purrblish`, and it's recommended that you mount a directory at `ROOT_DIR=/app/webroot`. The Purrblish daemon runs with UID 10001 and GID 10001, so make sure your webroot directory is owned by and writable for that user and group.

### Pre-built binaries

Binaries are always signed with [the PGP key for `sky@purrblish.com`, `0x720E10900830D20D`][pubkey-sky].

- Linux amd64: [Download][download-linux-amd64], [SHA256 checksum][download-linux-amd64-sha256], [PGP signature][download-linux-amd64-pgp]
- macOS aarch64: [Download][download-macos-aarch64], [SHA256 checksum][download-macos-aarch64-sha256], [PGP signature][download-macos-aarch64-pgp]
- Windows x86_64: [Download][download-windows-x86_64], [SHA256 checksum][download-windows-x86_64-sha256], [PGP signature][download-windows-x86_64-pgp]

Note that **only Linux is supported as a production environment**, but the macOS and Windows binaries could be useful if you want to test stuff locally.

### Via crates.io

If you have a current Rust toolchain available, you can install Purrblish via:

```bash
cargo install purrblish
```

### Building from source

Purrblish is a Rust project. Building is only tested with the latest stable release of Rust. To build, simply [get the source code][source], run `cargo build --release`, and copy the binaries from the `target/` folder to wherever you want them to be.

[docker-compose-example]: https://github.com/purrblish/docker-compose-example
[docs-site-config]: /host/site-config/
[download-linux-amd64-pgp]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-linux-amd64.zip.pgp
[download-linux-amd64-sha256]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-linux-amd64.zip.sha256
[download-linux-amd64]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-linux-amd64.zip
[download-macos-aarch64-pgp]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-macos-aarch64.zip.pgp
[download-macos-aarch64-sha256]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-macos-aarch64.zip.sha256
[download-macos-aarch64]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-macos-aarch64.zip
[download-windows-x86_64-pgp]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-windows-x86_64.zip.pgp
[download-windows-x86_64-sha256]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-windows-x86_64.zip.sha256
[download-windows-x86_64]: https://statics.purrblish.com/host/26.12.0/purrblish-26.12.0-windows-x86_64.zip
[pubkey-sky]: /pubkey-sky.txt
[source]: https://github.com/purrblish/host

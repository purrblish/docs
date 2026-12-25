---
layout: "@layouts/Layout.astro"
title: "Purrpush"
---

# Purrpush

Purrpush is a little CLI helper tool designed to deploy sites. As opposed to just throwing a `tar` archive at the server, Purrpush always does a delta update when available, and it also always pre-compresses assets with Brotli when it makes sense. I recommend using it if you can!

## Download and install

The current version is `26.12.0`.

### Pre-built binaries

Binaries are always signed with [the PGP key for `sky@purrblish.com`, `0x720E10900830D20D`][pubkey-sky].

- Linux amd64: [Download][download-linux-amd64], [SHA256 checksum][download-linux-amd64-sha256], [PGP signature][download-linux-amd64-pgp]
- macOS aarch64: [Download][download-macos-aarch64], [SHA256 checksum][download-macos-aarch64-sha256], [PGP signature][download-macos-aarch64-pgp]
- Windows x86_64: [Download][download-windows-x86_64], [SHA256 checksum][download-windows-x86_64-sha256], [PGP signature][download-windows-x86_64-pgp]

### Via crates.io

If you have a current Rust toolchain available, you can install Purrpush via

```bash
cargo install purrpush
```

### Building from source

Purrpush is a Rust project. Building is only tested with the latest stable release of Rust. To build, simply [get the source code][source], run `cargo build --release`, and copy the binaries from the `target/` folder wherever you want them to be.

## Usage

To get an overview of all available options, you can also run `purrpush --help`. All flags can also be set via environment variables if you prefer.

### Required flags

- `--url`/`PURRPUSH_URL`: Your site's root URL, or the deployment host URL if available.
- `--password`/`PURRPUSH_PASSWORD`: A valid deployment password.
- `--source`/`PURRPUSH_SOURCE`: Path to the directory containing the contents to be uploaded.

### Optional flags

- `--dry-run`/`PURRPUSH_DRY_RUN`: If set, only a preview will be printed and no actual changes will be made.
- `--skip-compression`/`PURRPUSH_SKIP_COMPRESSION`: If set, Purrpush will not pre-compress assets with Brotli.
- `--max-batch`/`PURRPUSH_MAX_BATCH`: If your upload is larger than the server's max upload size, Purrpush will split the upload into batches of at most this many mebibytes.

## Container image

An OCI container image containing the Purrpush binary is available via

- `docker.io/purrblish/cli`
- `ghcr.io/purrblish/cli`

The `latest` tag always points to the latest stable release. Individual version tags, like `26.12.0`, are also available. The `develop` tag always points to the current `main` development sources.

## CI action

For Forgejo Actions and GitHub Actions, a ready-made step is available at [`purrblish/deploy-action`][purrpush-deploy-action]. The available inputs are a 1:1 match for the flags documented above. Check that repository's `README.md` for details.

[download-linux-amd64]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-linux-amd64.zip
[download-linux-amd64-sha256]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-linux-amd64.zip.sha256
[download-linux-amd64-pgp]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-linux-amd64.zip.pgp
[download-macos-aarch64]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-macos-aarch64.zip
[download-macos-aarch64-sha256]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-macos-aarch64.zip.sha256
[download-macos-aarch64-pgp]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-macos-aarch64.zip.pgp
[download-windows-x86_64]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-windows-x86_64.zip
[download-windows-x86_64-sha256]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-windows-x86_64.zip.sha256
[download-windows-x86_64-pgp]: https://statics.purrblish.com/purrpush/26.12.0/purrpush-26.12.0-windows-x86_64.zip.pgp
[pubkey-sky]: /pubkey-sky.txt
[source]: https://github.com/purrblish/cli
[purrpush-deploy-action]: https://github.com/purrblish/deploy-action

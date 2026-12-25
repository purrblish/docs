---
layout: "@layouts/Layout.astro"
title: "Site configuration"
---

# Site configuration

Purrblish does not allow users to create unknown sites. Instead, each site needs a dedicated config file, called `purrblish.siteconfig.json`.

Sites are organized in sub-folders of the configured root directory. Each website is located in the directory named after the `Host` header, lowercased and with the port stripped. That is, the site `http://example.com` would be located in `$ROOT_DIR/example.com`, and a request to `https://purrblish.com:1234` would be routed to `$ROOT_DIR/purrblish.com`. The `purrblish.siteconfig.json` file should be located directly inside that directory.

## Basic configuration

```json
{
  "enable_serve": true,
  "enable_deploy": true,
  "deploy_passwords": [
    "$6$PXRphlfNBWdS/ls5$jggvXCEKQ5qrKxtqA6DTs4Wy2BcnLk9/dRjoEK31UQH/UnORcPFXIrmNOFpheqqqEWpoIBuP4CQY3lg/5hAVJ1"
  ]
}
```

If located at `$ROOT_DIR/example.com/purrblish.siteconfig.json`, it would mean that the deployed contents of that site are accessible to the public, and new deployments can also be made. The password in this case is `hunter2` (very creative). Note that multiple passwords can be provided if needed. If one of those two boolean fields is missing, a default value of `false` is assumed.

Changes to the config file get applied in real time, so there is no need to restart the Purrblish server.

## Generating passwords

The passwords in the config file follow Ulrich Drepper's Unix `sha256crypt`/`sha512crypt` specifications. If the `openssl` binary is available, you can generate the password hashes with:

- `openssl passwd -5` for SHA-256
- `openssl passwd -6` for SHA-512

Other algorithms, like `-apr1`, are not supported. If you need to create a password that looks like a token, you can use `openssl rand -hex 24` for example. Alternatively, you can have your users generate the password for you and only have them send you the hashed value.

## Whole-site redirects

Purrblish supports one special case in its site config: cases where you want to redirect a whole site to another one. This can be useful if you, for example, want to redirect `www.example.com` to `example.com`. To achieve that, create the host directory and create a `www.example.com/purrblish.siteconfig.json` file with contents like:

```json
{
  "enable_serve": true,
  "site_redirect": {
    "destination": "https://example.com/:splat",
    "code": 301
  }
}
```

In this example, deployments to the site are not possible, and all requests to the site are redirected to `example.com` with a `301` redirect. The whole-domain redirect engine supports the same redirect codes [as user-configured redirects in `purrblish.redirects.json`][docs-redirects].

[docs-redirects]: /publish/redirects/

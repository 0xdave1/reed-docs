---
title: Build and release
---

# Build and release the documentation site

## Requirements

- Node.js 20 or later
- npm

## Install dependencies

```bash
npm install
```

## Run locally

```bash
npm run start
```

Docusaurus starts a local development server and watches documentation files for changes.

## Create a production build

```bash
npm run build
```

The generated static site is written to the `build/` directory.

## Deployment

The production hosting provider and final documentation domain have not yet been selected. Configure the `url` value in `docusaurus.config.ts` and add a deployment workflow once hosting is chosen.

Do not publish a production URL until the build has been tested and the deployment is confirmed.
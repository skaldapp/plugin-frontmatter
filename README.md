# @skaldapp/plugin-frontmatter

A [markdown-it](https://github.com/markdown-it/markdown-it) plugin to get markdown frontmatter.

- Extracts frontmatter into markdown-it `env.frontmatter`.
- Allows providing default frontmatter via markdown-it `env.frontmatter`.
- Extracts markdown content without frontmatter into markdown-it `env.content`.

## Install

```sh
npm i @skaldapp/plugin-frontmatter
```

## Usage

```ts
import { frontmatterPlugin } from "@skaldapp/plugin-frontmatter";
import type { Env } from "markdown-it";
import MarkdownIt from "markdown-it";

const md = new MarkdownIt({ html: true }).use(frontmatterPlugin);
const env: Env = {};

const rendered = md.render(
  `\
---
title: foobar
---

Everything above **more** comment will be extracted as excerpt.

<!-- more -->

Things below **more** comment will not be included in the excerpt.
`,
  env,
);

console.log(env.frontmatter);
console.log(env.content);
console.log(env.excerpt);
```

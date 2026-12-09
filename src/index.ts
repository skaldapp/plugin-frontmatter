import type { MarkdownItPlugin } from "@mdit-vue/types";
import type { ComarkParsePreState } from "comark";

import comarkPluginFrontmatter from "comark/plugins/frontmatter";

export const frontmatterPlugin: MarkdownItPlugin = (md) => {
  const parse = md.parse.bind(md),
    { pre } = comarkPluginFrontmatter();
  md.parse = (markdown, env) => {
    const state: ComarkParsePreState = { markdown, options: {} };
    void pre?.(state);
    const { frontmatter, markdown: content } = state;
    return parse(content, Object.assign(env, { content, frontmatter }));
  };
};

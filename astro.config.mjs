// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import umami from "@yeskunall/astro-umami";
import solidJs from "@astrojs/solid-js";
import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://filip-wachowiak.vercel.app",
  integrations: [
    mdx(),
    sitemap(),
    solidJs(),
    umami({ id: "c42cbc9d-702d-4be1-9a05-c92219c3545a" }),
  ],
  adapter: vercel(),
});

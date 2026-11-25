// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://draguta.dev",
  trailingSlash: "never",
  devToolbar: {
    enabled: true,
    placement: "bottom-right",
  },
  integrations: [
    sitemap({ filter: (page) => !page.includes("/preview/") }),
    mdx(),
  ],

  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/InterVariable.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
      fallbacks: [
        "ui-sans-serif",
        "system-ui",
        "-apple-system",
        "BlinkMacSystemFont",
        "Segoe UI",
        "Roboto",
        "Helvetica Neue",
        "Arial",
        "sans-serif",
      ],
    },
    {
      provider: fontProviders.google(),
      name: "Newsreader",
      cssVariable: "--font-newsreader",
      weights: ["300 500"],
      styles: ["italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["ui-serif", "Charter", "Iowan Old Style", "Georgia", "serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: ["400"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: [
        "ui-monospace",
        "SFMono-Regular",
        "SF Mono",
        "Menlo",
        "Consolas",
        "monospace",
      ],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});

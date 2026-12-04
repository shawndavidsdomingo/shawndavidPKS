import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 configuration for the PKS Publication & Blog.
 * Theme: cybersecurity / networking (near-black navy, terminal green + cyan).
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Shawn David · PKS",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    // Project site: no https://, no trailing slash, includes the repo name.
    baseUrl: "shawndavidsdomingo.github.io/shawndavidPKS",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "created",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "JetBrains Mono",
        body: "Source Sans Pro",
        code: "JetBrains Mono",
      },
      colors: {
        // Light mode (optional): cool white, deep teal links, dark green accents
        lightMode: {
          light: "#f4f7fb",
          lightgray: "#d5dde8",
          gray: "#5b6b82",
          darkgray: "#2b3a4f",
          dark: "#0b1220",
          secondary: "#0a6c80",
          tertiary: "#1a7f4b",
          highlight: "rgba(10, 108, 128, 0.12)",
          textHighlight: "#ffd54f88",
        },
        // Dark mode (the main look): near-black navy, cyan links, terminal green
        darkMode: {
          light: "#0b1220",
          lightgray: "#1f2d44",
          gray: "#8a9bb3",
          darkgray: "#c9d4e5",
          dark: "#eaf2ff",
          secondary: "#22d3ee",
          tertiary: "#3ddc84",
          highlight: "rgba(34, 211, 238, 0.12)",
          textHighlight: "#ffb70066",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: { light: "github-light", dark: "github-dark" },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
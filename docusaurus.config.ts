import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";

const config: Config = {
  title: "REED Documentation",
  tagline: "Your words. Your camera. Your flow.",
  favicon: "img/favicon.ico",
  url: "https://example.com", // Replace with the final documentation domain before deployment.
  baseUrl: "/",
  organizationName: "0xdave1",
  projectName: "reed-docs",
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "/",
          editUrl: "https://github.com/0xdave1/reed-docs/tree/main/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      },
    ],
  ],
  themeConfig: {
    image: "img/reed-social-card.png",
    navbar: {
      title: "REED",
      items: [
        { type: "docSidebar", sidebarId: "tutorialSidebar", position: "left", label: "Documentation" },
        { href: "https://github.com/0xdave1/reed-docs", label: "GitHub", position: "right" },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Documentation",
          items: [
            { label: "Introduction", to: "/" },
            { label: "Getting started", to: "/getting-started/installation" },
          ],
        },
        {
          title: "REED",
          items: [
            { label: "GitHub repository", href: "https://github.com/0xdave1/reed-docs" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} REED. Documentation for REED V1.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;

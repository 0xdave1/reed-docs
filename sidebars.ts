import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    "intro",
    {
      type: "category",
      label: "Getting started",
      items: ["getting-started/installation", "getting-started/first-launch"],
    },
    {
      type: "category",
      label: "Using REED",
      items: [
        "user-guide/dashboard",
        "user-guide/scripts-library",
        "user-guide/script-editor",
        "user-guide/teleprompter-setup",
        "user-guide/reading-studio",
        "user-guide/floating-teleprompter",
        "user-guide/camera-studio",
        "user-guide/recording-review",
        "user-guide/settings",
      ],
    },
    {
      type: "category",
      label: "Screen reference",
      items: [
        "screens/index",
        "screens/splash",
        "screens/onboarding",
        "screens/home-dashboard",
        "screens/scripts-library",
        "screens/script-editor",
        "screens/teleprompter-setup",
        "screens/reading-studio",
        "screens/floating-teleprompter",
        "screens/camera-studio",
        "screens/recording-review",
        "screens/settings",
      ],
    },
    {
      type: "category",
      label: "Walkthroughs",
      link: { type: "generated-index" },
      items: [
        "walkthroughs/create-and-manage-script",
        "walkthroughs/import-script",
        "walkthroughs/configure-teleprompter",
        "walkthroughs/auto-and-manual-scrolling",
        "walkthroughs/floating-teleprompter",
        "walkthroughs/record-video",
        "walkthroughs/review-recording",
      ],
    },
    {
      type: "category",
      label: "Features",
      items: ["features/scrolling-controls", "features/countdown"],
    },
    {
      type: "category",
      label: "Troubleshooting",
      items: ["troubleshooting/common-issues"],
    },
    {
      type: "category",
      label: "Developer documentation",
      items: ["developers/project-overview", "developers/build-and-release"],
    },
  ],
};

export default sidebars;

import React, { useEffect, useState } from "react";
import type { Preview, Decorator } from "@storybook/react";
import "../src/globals.css";

// Theme CSS imports — add new themes here
const THEME_CSS: Record<string, () => Promise<{ default: string }>> = {
  spotify: () => import("../src/themes/spotify/globals.css?raw"),
};

const THEME_LIST = ["default", ...Object.keys(THEME_CSS)];

// Global decorator that injects theme CSS into every story
const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme || "default";
  const [css, setCss] = useState<string | null>(null);

  useEffect(() => {
    if (theme === "default" || !THEME_CSS[theme]) {
      setCss(null);
      return;
    }
    THEME_CSS[theme]()
      .then((mod) => setCss(mod.default))
      .catch(() => setCss(null));
  }, [theme]);

  return (
    <>
      {css && <style>{css}</style>}
      <Story />
    </>
  );
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Extracted design system theme",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: THEME_LIST.map((t) => ({
          value: t,
          title: t.charAt(0).toUpperCase() + t.slice(1),
        })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "default",
  },
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "centered",
  },
};

export default preview;

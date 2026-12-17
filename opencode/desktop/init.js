const plugin = require("@opencode/plugin");

module.exports = plugin.defineWindow((ctx) => {
  ctx.AddTheme({
    id: "demig-one",
    name: "Demig One",
    light: {
      palette: {
        neutral: "#f5f5f2",
        ink: "#383a42",
        primary: "#315fc2",
        accent: "#A626A4",
        success: "#39752a",
        warning: "#8a5700",
        error: "#de3e35",
        info: "#315fc2",
        diffAdd: "#39752a",
        diffDelete: "#de3e35"
      },
      overrides: {
        "background-bg-base": "#f5f5f2",
        "background-base": "#f5f5f2",
        "background-bg-deep": "#f1f1ee",
        "text-base": "#383a42",
        "text-weak": "#626875",
        "syntax-comment": "#626875",
        "syntax-keyword": "#A626A4",
        "syntax-variable": "#E45649",
        "syntax-type": "#C18401",
        "syntax-operator": "#383A42",
        "syntax-punctuation": "#383a42",
        "syntax-string": "#39752a",
        "syntax-primitive": "#8a5700",
        "syntax-constant": "#8a5700",
        "syntax-property": "#315fc2",
        "markdown-link": "#315fc2",
        "markdown-text": "#383a42",
        "markdown-code": "#39752a",
        "markdown-heading": "#A626A4"
      },
      v2Overrides: {
        "v2-grey-50": "#f5f5f2",
        "v2-background-bg-deep": "#f1f1ee"
      }
    },
    dark: {
      palette: {
        neutral: "#21252b",
        ink: "#c8ced9",
        primary: "#82bbf4",
        accent: "#d5a2e9",
        success: "#a9cf8a",
        warning: "#edc788",
        error: "#f18d96",
        info: "#82bbf4",
        diffAdd: "#a9cf8a",
        diffDelete: "#f18d96"
      },
      overrides: {
        "background-bg-base": "#21252b",
        "background-base": "#21252b",
        "background-bg-deep": "#1c1f24",
        "text-base": "#c8ced9",
        "text-weak": "#9ca7b9",
        "syntax-comment": "#9ca7b9",
        "syntax-keyword": "#d5a2e9",
        "syntax-variable": "#f18d96",
        "syntax-type": "#edc788",
        "syntax-operator": "#d5a2e9",
        "syntax-punctuation": "#c8ced9",
        "syntax-string": "#a9cf8a",
        "syntax-primitive": "#edc788",
        "syntax-constant": "#edc788",
        "syntax-property": "#82bbf4",
        "markdown-link": "#82bbf4",
        "markdown-text": "#c8ced9",
        "markdown-code": "#a9cf8a",
        "markdown-heading": "#d5a2e9"
      },
      v2Overrides: {
        "v2-grey-1100": "#21252b",
        "v2-background-bg-deep": "#1c1f24"
      }
    }
  });
});

import { definePlugin } from "@expressive-code/core";

const languageMap: Record<string, string> = {
  'javascript': 'JS',
  'typescript': 'TS',
  'python': 'Python',
  'java': 'Java',
  'cpp': 'C++',
  'csharp': 'C#',
  'go': 'Go',
  'rust': 'Rust',
  'php': 'PHP',
  'ruby': 'Ruby',
  'swift': 'Swift',
  'kotlin': 'Kotlin',
  'html': 'HTML',
  'css': 'CSS',
  'scss': 'SCSS',
  'bash': 'Bash',
  'shell': 'Shell',
  'json': 'JSON',
  'yaml': 'YAML',
  'toml': 'TOML',
  'markdown': 'MD',
  'mdx': 'MDX',
};

export function pluginLanguageBadge() {
  return definePlugin({
    name: "Language Badge",
    hooks: {
      postprocessRenderedBlock: (context) => {
        const block = context.renderData.blockAst;
        const language = context.codeBlock.language;

        if (language && block.properties) {
          const displayName = languageMap[language] || language;
          block.properties['data-language'] = displayName;

          const colors: Record<string, string> = {
            'javascript': '50',
            'typescript': '210',
            'python': '200',
            'java': '30',
            'cpp': '350',
            'go': '190',
            'rust': '20',
            'php': '220',
            'html': '0',
            'css': '240',
          };

          if (colors[language]) {
            block.properties['style'] = `--hue: ${colors[language]};`;
          }
        }
      }
    },
    baseStyles: `
    [data-language] {
      position: relative;
    }

    [data-language]::before {
      position: absolute;
      z-index: 2;
      right: 0.5rem;
      top: 0.5rem;
      padding: 0.15rem 0.6rem;
      content: attr(data-language);
      font-family: "JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: oklch(0.9 0.05 var(--hue, 200));
      background: oklch(0.15 0.04 var(--hue, 200) / 0.85);
      border: 1px solid oklch(0.5 0.06 var(--hue, 200) / 0.2);
      border-radius: 0.375rem;
      pointer-events: none;
      backdrop-filter: blur(8px);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      opacity: 0.95;
      transition: all 0.2s ease;
    }

    .frame.has-title [data-language]::before {
      right: auto;
      left: 0.5rem;
      top: 2.8rem;
    }

    .frame.is-terminal [data-language]::before {
      display: none;
    }

    @media (hover: hover) {
      .frame:not(.has-title):not(.is-terminal) [data-language]::before {
        opacity: 0.4;
      }
      .frame:not(.has-title):not(.is-terminal):hover [data-language]::before {
        opacity: 1;
        transform: scale(1.02);
      }
    }

    @media (prefers-color-scheme: light) {
      [data-language]::before {
        color: oklch(0.2 0.05 var(--hue, 200));
        background: oklch(0.9 0.03 var(--hue, 200) / 0.85);
        border-color: oklch(0.7 0.05 var(--hue, 200) / 0.3);
      }
    }
    `,
  });
}

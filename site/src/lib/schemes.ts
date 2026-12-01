// Colour schemes to try on the lesson layout (D-051). "Paper" is the original look and stays the
// default: its colours live in Lesson.astro and are not repeated here. Every other scheme sets
// every token, once for light and once for dark. Fonts and spacing are the same in all schemes.

type Tokens = {
  bg: string; surface: string; ink: string; muted: string; line: string;
  accent: string; "accent-soft": string; code: string; term: string;
  note: string; "note-bg": string; key: string; "key-bg": string;
  gotcha: string; "gotcha-bg": string; try: string; "try-bg": string;
};
export type Scheme = { id: string; name: string; light: Tokens; dark: Tokens };

export const PAPER = { id: "paper", name: "Paper (original)" };

export const schemes: Scheme[] = [
  {
    id: "slate", name: "Slate: cool grey docs",
    light: {
      bg: "#f7f8fa", surface: "#ffffff", ink: "#1d2330", muted: "#5d6676", line: "#dde1e8",
      accent: "#2f6fde", "accent-soft": "#e6eefc", code: "#eef1f5", term: "#6d3fd6",
      note: "#5b6b80", "note-bg": "#eef2f7", key: "#a86400", "key-bg": "#fdf4e4",
      gotcha: "#c2362b", "gotcha-bg": "#fdecea", try: "#0f7b6c", "try-bg": "#e4f5f1",
    },
    dark: {
      bg: "#0f1218", surface: "#161a22", ink: "#e3e7ee", muted: "#9099a8", line: "#262c38",
      accent: "#6ea8ff", "accent-soft": "#19243a", code: "#1c212b", term: "#b69cff",
      note: "#a3b1c6", "note-bg": "#1a202a", key: "#f2b24c", "key-bg": "#2a2213",
      gotcha: "#ff8a80", "gotcha-bg": "#2e1a1a", try: "#4fd1b5", "try-bg": "#142824",
    },
  },
  {
    id: "terminal", name: "Terminal: green and amber",
    light: {
      bg: "#fbfcfa", surface: "#ffffff", ink: "#17201a", muted: "#5a685e", line: "#dbe3dc",
      accent: "#15803d", "accent-soft": "#e3f3e8", code: "#eef3ef", term: "#a15c07",
      note: "#586a5f", "note-bg": "#eef3f0", key: "#a15c07", "key-bg": "#fbf3dc",
      gotcha: "#b91c1c", "gotcha-bg": "#fbeaea", try: "#0e7490", "try-bg": "#e2f3f7",
    },
    dark: {
      bg: "#0b0e0c", surface: "#111512", ink: "#d6e2d8", muted: "#8a9a8e", line: "#223026",
      accent: "#4ade80", "accent-soft": "#13261a", code: "#18201a", term: "#facc15",
      note: "#93a39a", "note-bg": "#151c17", key: "#facc15", "key-bg": "#262110",
      gotcha: "#f87171", "gotcha-bg": "#2a1515", try: "#22d3ee", "try-bg": "#0f2328",
    },
  },
  {
    id: "blueprint", name: "Blueprint: navy and cyan",
    light: {
      bg: "#f3f7fc", surface: "#ffffff", ink: "#0f2240", muted: "#50627d", line: "#d3deec",
      accent: "#0b6bcb", "accent-soft": "#e0edfb", code: "#e8f0fa", term: "#b45309",
      note: "#4f6584", "note-bg": "#e9f0f8", key: "#b45309", "key-bg": "#fbf0de",
      gotcha: "#c0392b", "gotcha-bg": "#fbe9e7", try: "#0f766e", "try-bg": "#e0f3f0",
    },
    dark: {
      bg: "#0c1626", surface: "#112038", ink: "#dde7f5", muted: "#8ea2bf", line: "#1f3352",
      accent: "#5cc8ff", "accent-soft": "#12304d", code: "#15284a", term: "#ffd166",
      note: "#9fb3cf", "note-bg": "#13233c", key: "#ffd166", "key-bg": "#2a2a1e",
      gotcha: "#ff7b7b", "gotcha-bg": "#2e1b26", try: "#6ee7b7", "try-bg": "#10302c",
    },
  },
  {
    id: "ink", name: "Ink: white, black and violet",
    light: {
      bg: "#ffffff", surface: "#fafafa", ink: "#111111", muted: "#555555", line: "#e5e5e5",
      accent: "#6d28d9", "accent-soft": "#f1eafd", code: "#f4f4f5", term: "#c2410c",
      note: "#52525b", "note-bg": "#f4f4f5", key: "#b45309", "key-bg": "#fdf6e3",
      gotcha: "#dc2626", "gotcha-bg": "#fdeeee", try: "#047857", "try-bg": "#e7f6ef",
    },
    dark: {
      bg: "#09090b", surface: "#121214", ink: "#f4f4f5", muted: "#a1a1aa", line: "#27272a",
      accent: "#a78bfa", "accent-soft": "#1f1a33", code: "#18181b", term: "#fb923c",
      note: "#a1a1aa", "note-bg": "#161618", key: "#fbbf24", "key-bg": "#231d0e",
      gotcha: "#f87171", "gotcha-bg": "#2a1414", try: "#34d399", "try-bg": "#0f2419",
    },
  },
];

const vars = (t: Tokens) => Object.entries(t).map(([k, v]) => `--${k}:${v};`).join("");

/** CSS for every scheme. `html:root[...]` outranks Paper's `:root[...]` rules wherever they sit. */
export function schemesCss(): string {
  return schemes.map(({ id, light, dark }) => {
    const sel = `html:root[data-scheme="${id}"]`;
    return [
      `${sel}{color-scheme:light;${vars(light)}}`,
      `@media (prefers-color-scheme: dark){${sel}:not([data-theme="light"]){color-scheme:dark;${vars(dark)}}}`,
      `${sel}[data-theme="dark"]{color-scheme:dark;${vars(dark)}}`,
    ].join("\n");
  }).join("\n");
}

export const TOOL_GROUPS = [
  'languages',
  'web',
  'infra',
  'gamedev',
  'hardware',
  'everyday',
] as const;
export type ToolGroup = (typeof TOOL_GROUPS)[number];

export interface Tool {
  /** Stable id, referenced from project frontmatter (`tools: [godot, unity]`). */
  id: string;
  name: string;
  href: string;
  /** Simple Icons name (see `#lib/components/tools/icons.ts`); tools without one get a monogram. */
  icon?: string;
  group: ToolGroup;
}

/** Tools grouped for the About page; the order inside a group is the display order. */
export const tools: Tool[] = [
  // Languages
  {
    id: 'typescript',
    name: 'TypeScript',
    href: 'https://www.typescriptlang.org/',
    icon: 'typescript',
    group: 'languages',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    href: 'https://developer.mozilla.org/docs/Web/javascript/',
    icon: 'javascript',
    group: 'languages',
  },
  { id: 'java', name: 'Java', href: 'https://openjdk.org/', icon: 'openjdk', group: 'languages' },
  {
    id: 'python',
    name: 'Python',
    href: 'https://www.python.org/',
    icon: 'python',
    group: 'languages',
  },
  { id: 'c', name: 'C', href: 'https://gcc.gnu.org/', icon: 'c', group: 'languages' },
  { id: 'cpp', name: 'C++', href: 'https://isocpp.org/', icon: 'cplusplus', group: 'languages' },
  {
    id: 'csharp',
    name: 'C#',
    href: 'https://learn.microsoft.com/dotnet/csharp/',
    icon: 'csharp',
    group: 'languages',
  },
  {
    id: 'rust',
    name: 'Rust',
    href: 'https://www.rust-lang.org/',
    icon: 'rust',
    group: 'languages',
  },
  {
    id: 'gdscript',
    name: 'GDScript',
    href: 'https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript',
    icon: 'godotengine',
    group: 'languages',
  },
  {
    id: 'latex',
    name: 'LaTeX',
    href: 'https://www.latex-project.org/',
    icon: 'latex',
    group: 'languages',
  },
  { id: 'typst', name: 'Typst', href: 'https://typst.app/', icon: 'typst', group: 'languages' },
  // Web
  {
    id: 'html',
    name: 'HTML',
    href: 'https://developer.mozilla.org/docs/Web/HTML',
    icon: 'html5',
    group: 'web',
  },
  {
    id: 'css',
    name: 'CSS',
    href: 'https://developer.mozilla.org/docs/Web/CSS',
    icon: 'css',
    group: 'web',
  },
  {
    id: 'svelte',
    name: 'Svelte / SvelteKit',
    href: 'https://svelte.dev/',
    icon: 'svelte',
    group: 'web',
  },
  { id: 'react', name: 'React', href: 'https://react.dev/', icon: 'react', group: 'web' },
  { id: 'vue', name: 'Vue.js', href: 'https://vuejs.org/', icon: 'vuedotjs', group: 'web' },
  { id: 'nuxt', name: 'Nuxt', href: 'https://nuxt.com/', icon: 'nuxt', group: 'web' },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    href: 'https://tailwindcss.com/',
    icon: 'tailwindcss',
    group: 'web',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    href: 'https://getbootstrap.com/',
    icon: 'bootstrap',
    group: 'web',
  },
  { id: 'node', name: 'Node.js', href: 'https://nodejs.org/', icon: 'nodedotjs', group: 'web' },
  { id: 'nestjs', name: 'NestJS', href: 'https://nestjs.com/', icon: 'nestjs', group: 'web' },
  { id: 'express', name: 'Express', href: 'https://expressjs.com/', icon: 'express', group: 'web' },
  {
    id: 'rest',
    name: 'REST',
    href: 'https://developer.mozilla.org/docs/Glossary/REST',
    group: 'web',
  },
  { id: 'graphql', name: 'GraphQL', href: 'https://graphql.org/', icon: 'graphql', group: 'web' },
  { id: 'prisma', name: 'Prisma', href: 'https://www.prisma.io/', icon: 'prisma', group: 'web' },
  {
    id: 'drizzle',
    name: 'Drizzle ORM',
    href: 'https://orm.drizzle.team/',
    icon: 'drizzle',
    group: 'web',
  },
  {
    id: 'meilisearch',
    name: 'Meilisearch',
    href: 'https://www.meilisearch.com/',
    icon: 'meilisearch',
    group: 'web',
  },
  // Infrastructure & self-hosting
  { id: 'docker', name: 'Docker', href: 'https://www.docker.com/', icon: 'docker', group: 'infra' },
  { id: 'nginx', name: 'nginx', href: 'https://nginx.org/', icon: 'nginx', group: 'infra' },
  { id: 'linux', name: 'Linux', href: 'https://www.debian.org/', icon: 'linux', group: 'infra' },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    href: 'https://www.postgresql.org/',
    icon: 'postgresql',
    group: 'infra',
  },
  { id: 'sqlite', name: 'SQLite', href: 'https://www.sqlite.org/', icon: 'sqlite', group: 'infra' },
  { id: 'redis', name: 'Redis', href: 'https://redis.io/', icon: 'redis', group: 'infra' },
  {
    id: 'keycloak',
    name: 'Keycloak',
    href: 'https://www.keycloak.org/',
    icon: 'keycloak',
    group: 'infra',
  },
  {
    id: 'prometheus',
    name: 'Prometheus',
    href: 'https://prometheus.io/',
    icon: 'prometheus',
    group: 'infra',
  },
  { id: 'grafana', name: 'Grafana', href: 'https://grafana.com/', icon: 'grafana', group: 'infra' },
  { id: 'beszel', name: 'Beszel', href: 'https://beszel.dev/', group: 'infra' },
  {
    id: 'uptimekuma',
    name: 'Uptime Kuma',
    href: 'https://uptime.kuma.pet/',
    icon: 'uptimekuma',
    group: 'infra',
  },
  { id: 'dockhand', name: 'Dockhand', href: 'https://github.com/Finsys/dockhand', group: 'infra' },
  { id: 'infisical', name: 'Infisical', href: 'https://infisical.com/', group: 'infra' },
  { id: 'wikijs', name: 'Wiki.js', href: 'https://js.wiki/', icon: 'wikidotjs', group: 'infra' },
  {
    id: 'databasus',
    name: 'Databasus',
    href: 'https://github.com/databasus/databasus',
    group: 'infra',
  },
  { id: 'rustfs', name: 'RustFS', href: 'https://rustfs.com/', icon: 'rustfs', group: 'infra' },
  // Game dev
  {
    id: 'godot',
    name: 'Godot Engine',
    href: 'https://godotengine.org/',
    icon: 'godotengine',
    group: 'gamedev',
  },
  { id: 'unity', name: 'Unity', href: 'https://unity.com/', icon: 'unity', group: 'gamedev' },
  {
    id: 'aseprite',
    name: 'Aseprite',
    href: 'https://www.aseprite.org/',
    icon: 'aseprite',
    group: 'gamedev',
  },
  {
    id: 'blender',
    name: 'Blender',
    href: 'https://www.blender.org/',
    icon: 'blender',
    group: 'gamedev',
  },
  { id: 'logicpro', name: 'Logic Pro', href: 'https://www.apple.com/logic-pro/', group: 'gamedev' },
  { id: 'gimp', name: 'GIMP', href: 'https://www.gimp.org/', icon: 'gimp', group: 'gamedev' },
  {
    id: 'audacity',
    name: 'Audacity',
    href: 'https://www.audacityteam.org/',
    icon: 'audacity',
    group: 'gamedev',
  },
  {
    id: 'inkscape',
    name: 'Inkscape',
    href: 'https://inkscape.org/',
    icon: 'inkscape',
    group: 'gamedev',
  },
  // Hardware
  {
    id: 'arduino',
    name: 'Arduino',
    href: 'https://www.arduino.cc/',
    icon: 'arduino',
    group: 'hardware',
  },
  {
    id: 'raspberrypi',
    name: 'Raspberry Pi',
    href: 'https://www.raspberrypi.com/',
    icon: 'raspberrypi',
    group: 'hardware',
  },
  {
    id: 'esp32',
    name: 'ESP32',
    href: 'https://www.espressif.com/en/products/socs/esp32',
    icon: 'espressif',
    group: 'hardware',
  },
  { id: 'wled', name: 'WLED', href: 'https://kno.wled.ge/', group: 'hardware' },
  {
    id: 'homeassistant',
    name: 'Home Assistant',
    href: 'https://www.home-assistant.io/',
    icon: 'homeassistant',
    group: 'hardware',
  },
  {
    id: 'fusion',
    name: 'Fusion',
    href: 'https://www.autodesk.com/products/fusion-360/',
    icon: 'autodesk',
    group: 'hardware',
  },
  {
    id: 'prusaslicer',
    name: 'PrusaSlicer',
    href: 'https://www.prusa3d.com/page/prusaslicer_424/',
    group: 'hardware',
  },
  // Everyday
  { id: 'git', name: 'Git', href: 'https://git-scm.com/', icon: 'git', group: 'everyday' },
  { id: 'github', name: 'GitHub', href: 'https://github.com/', icon: 'github', group: 'everyday' },
  { id: 'gitlab', name: 'GitLab', href: 'https://gitlab.com/', icon: 'gitlab', group: 'everyday' },
  { id: 'pnpm', name: 'pnpm', href: 'https://pnpm.io/', icon: 'pnpm', group: 'everyday' },
  { id: 'eslint', name: 'ESLint', href: 'https://eslint.org/', icon: 'eslint', group: 'everyday' },
  {
    id: 'prettier',
    name: 'Prettier',
    href: 'https://prettier.io/',
    icon: 'prettier',
    group: 'everyday',
  },
  {
    id: 'jetbrains',
    name: 'JetBrains IDEs',
    href: 'https://www.jetbrains.com/ides/',
    icon: 'jetbrains',
    group: 'everyday',
  },
  {
    id: 'bash',
    name: 'Bash',
    href: 'https://www.gnu.org/software/bash/',
    icon: 'gnubash',
    group: 'everyday',
  },
  { id: 'zsh', name: 'Zsh', href: 'https://www.zsh.org/', icon: 'zsh', group: 'everyday' },
  {
    id: 'nextcloud',
    name: 'Nextcloud',
    href: 'https://nextcloud.com/',
    icon: 'nextcloud',
    group: 'everyday',
  },
  {
    id: 'discord',
    name: 'Discord',
    href: 'https://discord.com/',
    icon: 'discord',
    group: 'everyday',
  },
  { id: 'discordjs', name: 'discord.js', href: 'https://discord.js.org/', group: 'everyday' },
  {
    id: 'postman',
    name: 'Postman',
    href: 'https://www.postman.com/',
    icon: 'postman',
    group: 'everyday',
  },
  { id: 'ms365', name: 'Microsoft 365', href: 'https://microsoft365.com/', group: 'everyday' },
];

export const toolById = new Map(tools.map((t) => [t.id, t]));

export function toolsByGroup(): Record<ToolGroup, Tool[]> {
  const out = Object.fromEntries(TOOL_GROUPS.map((g) => [g, [] as Tool[]])) as Record<
    ToolGroup,
    Tool[]
  >;
  for (const t of tools) out[t.group].push(t);
  return out;
}

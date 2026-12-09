import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import simpleIcons from '@iconify-json/simple-icons/icons.json';
import { TOOL_GROUPS, tools } from './tools';

const iconsSource = readFileSync(new URL('../components/tools/icons.ts', import.meta.url), 'utf8');

describe('tools', () => {
  it('has unique ids and known groups', () => {
    const ids = tools.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const t of tools) expect(TOOL_GROUPS).toContain(t.group);
  });

  it('uses only Simple Icons that exist and are imported in the icon map', () => {
    const known = simpleIcons.icons as Record<string, unknown>;
    for (const t of tools) {
      if (!t.icon) continue;
      expect(t.icon in known, `${t.id}: simple-icons/${t.icon}`).toBe(true);
      expect(iconsSource, `${t.id}: import ~icons/simple-icons/${t.icon}`).toContain(
        `~icons/simple-icons/${t.icon}'`,
      );
    }
  });
});

import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getFeaturedProject, getProject, getProjectArticles, getProjects } from './projects';
import { getArticles } from './index';
import { toolById } from '#lib/data/tools.ts';

const all = [...getProjects('en'), ...getProjects('de')];

describe('projects', () => {
  it('has the same projects in both locales', () => {
    const en = getProjects('en')
      .map((p) => p.slug)
      .sort();
    const de = getProjects('de')
      .map((p) => p.slug)
      .sort();
    expect(en.length).toBeGreaterThan(0);
    expect(de).toEqual(en);
  });

  it('is sorted by order', () => {
    const list = getProjects('en');
    for (let i = 1; i < list.length; i++) expect(list[i - 1].order <= list[i].order).toBe(true);
  });

  it('references known tools, articles, related projects and covers', () => {
    const slugs = new Set(getProjects('en').map((p) => p.slug));
    const articles = new Set(getArticles('en', { includeDrafts: true }).map((a) => a.slug));
    for (const p of all) {
      for (const t of p.tools) expect(toolById.has(t), `${p.slug}: tool ${t}`).toBe(true);
      for (const a of p.articles) expect(articles.has(a), `${p.slug}: article ${a}`).toBe(true);
      for (const r of p.related) expect(slugs.has(r), `${p.slug}: related ${r}`).toBe(true);
      expect(p.related).not.toContain(p.slug);
      if (p.cover) expect(existsSync(`static${p.cover}`), p.cover).toBe(true);
    }
  });

  it('has exactly one featured project per locale', () => {
    for (const locale of ['en', 'de'] as const) {
      expect(getProjects(locale).filter((p) => p.featured)).toHaveLength(1);
      expect(getFeaturedProject(locale)?.featured).toBe(true);
    }
  });

  it('renders the body and collects tagged articles', () => {
    const p = getProject('en', 'web');
    expect(p).toBeDefined();
    expect(p!.html).toContain('<h2');
    const linked = getProjectArticles('en', p!);
    expect(linked.length).toBeGreaterThan(0);
    expect(linked.every((a) => a.tags.includes('Bday'))).toBe(true);
    expect(new Set(linked.map((a) => a.slug)).size).toBe(linked.length);
  });
});

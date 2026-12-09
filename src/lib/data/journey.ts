/**
 * Work, study and volunteering timeline on the About page.
 * Strings containing a dot and no space are i18n keys (see `about.journey.*`).
 */
export type JourneyKind = 'work' | 'study' | 'volunteer';

export interface JourneyEvent {
  title: string;
  desc?: string;
  from: string;
  /** `undefined` means "today" (translated). */
  to?: string;
  kind: JourneyKind;
}

export const journey: JourneyEvent[] = [
  {
    title: 'about.journey.andrena',
    desc: 'about.journey.andrena_desc',
    from: '2025',
    kind: 'work',
  },
  {
    title: 'about.journey.kit_gamejam',
    desc: 'about.journey.kit_gamejam_desc',
    from: '2024',
    kind: 'volunteer',
  },
  {
    title: 'about.journey.level42',
    desc: 'about.journey.level42_desc',
    from: '2024',
    kind: 'volunteer',
  },
  {
    title: 'about.journey.iss',
    desc: 'about.journey.iss_org',
    from: '2021',
    to: '2025',
    kind: 'work',
  },
  {
    title: 'eezi - Eine Einführung zum Informatikstudium',
    desc: 'about.journey.eezi_desc',
    from: '2021',
    to: '2025',
    kind: 'volunteer',
  },
  {
    title: 'about.journey.hadiko_vev',
    desc: 'about.journey.hadiko_vev_desc',
    from: '2020',
    kind: 'volunteer',
  },
  { title: 'HaDiKo e.V.', desc: 'about.journey.hadiko_ev_desc', from: '2020', kind: 'volunteer' },
  {
    title: 'about.journey.lila_pause',
    desc: 'about.journey.lila_pause_desc',
    from: '2018',
    to: '2024',
    kind: 'volunteer',
  },
  {
    title: 'Akk - Arbeitskreis Kultur und Kommunikation',
    desc: 'about.journey.akk_desc',
    from: '2018',
    to: '2024',
    kind: 'volunteer',
  },
  {
    title: 'about.journey.fsmi',
    desc: 'about.journey.fsmi_desc',
    from: '2018',
    to: '2020',
    kind: 'volunteer',
  },
  { title: 'about.journey.uni', desc: 'about.journey.uni_org', from: '2018', kind: 'study' },
  {
    title: 'about.journey.mannheim',
    desc: 'about.journey.mannheim_desc',
    from: '2014',
    to: '2018',
    kind: 'volunteer',
  },
  {
    title: 'about.journey.moll',
    desc: 'about.journey.moll_desc',
    from: '2010',
    to: '2018',
    kind: 'volunteer',
  },
];

export const CV_URL = 'https://rxresu.me/elias.schaut/lebenslauf';

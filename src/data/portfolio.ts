export type Palette = { from: string; via: string; to: string; accent: string };
const blue: Palette = { from: '#031326', via: '#075985', to: '#020617', accent: '#38bdf8' };
const electric: Palette = { from: '#071a35', via: '#1d4ed8', to: '#020617', accent: '#60a5fa' };
const cyan: Palette = { from: '#042f3b', via: '#0e7490', to: '#020617', accent: '#22d3ee' };

export const profile = {
  fullName: 'Bannu', displayName: 'Bannu', firstName: 'BANNU', seriesTag: 'DEVELOPER • PHOTOGRAPHER', originalLabel: 'BANNU DIGITAL',
  role: 'App Developer • Photographer', tagline: ['Building apps. Capturing moments.'],
  intro: 'I’m Bannu, building fast, simple apps and documenting the world through photography.',
  location: 'India', email: 'bannugaduu@gamil.com',
  links: { discord: 'https://discord.gg/bwm8BDtJ4n', instagram: 'https://www.instagram.com/bannu5424u?jplx=MThzcnA3azhxY3llag==' },
  resumePdf: '', portrait: { src: `${import.meta.env.BASE_URL}assets/bannu-profile.png`, srcSet: `${import.meta.env.BASE_URL}assets/bannu-profile.png`, alt: 'Portrait of Bannu' }, interests: ['Photography', 'Fast UI', 'Mobile & desktop apps'],
};
export const education = [{ school: 'Independent Learning', place: 'Online', degree: 'App Development & Photography', period: 'Ongoing', score: 'Building in public' }];
export const experience = [{ company: 'Independent Projects', role: 'Developer & Photographer', place: 'Bannu Digital', period: 'Now building', points: ['Designing simple, fast interfaces for mobile and desktop.', 'Exploring app development and ImGui-based UI work.', 'Creating and sharing photography with a personal point of view.'] }];

export type Metric = { value: string; label: string };
export type Project = { id: string; title: string; year: string; genre: string; logline: string; stack: string[]; build: string[]; features: string[]; metrics: Metric[]; github?: string; youtube?: string; thumbnail?: string; palette: Palette; motif: 'shield' | 'flow' | 'tenants' };
export const projects: Project[] = [
  { id: 'justmusic', title: 'JustMusic', year: '2026', genre: 'MUSIC APP • MOBILE + PC', logline: 'A simple, fast-response music experience with a clean UI and no ads or subscriptions.', stack: ['Mobile', 'Desktop', 'ImGui UI', 'Fast interaction'], build: ['Designed around a focused listening experience instead of clutter.', 'The product direction is completely free, with no ads and no subscription wall.'], features: ['Simple interface', 'Fast response', 'Mobile and PC direction', 'No ads', 'No subscription'], metrics: [{ value: '0', label: 'ads' }, { value: '0', label: 'subscriptions' }, { value: '2', label: 'platforms' }], thumbnail: `${import.meta.env.BASE_URL}assets/justmusic.png`, palette: blue, motif: 'flow' },
  { id: 'freefire-panel', title: 'Panel UI', year: '2026', genre: 'IMGUI • UI UTILITY', logline: 'A responsive ImGui interface focused on layout, controls and fast feedback.', stack: ['C++', 'ImGui', 'UI systems'], build: ['Experimenting with compact utility interfaces and responsive control layouts.', 'Watch the panel UI walkthrough on YouTube and join Discord for updates.'], features: ['Responsive panels', 'Fast feedback', 'Compact controls', 'Utility-first layouts'], metrics: [{ value: 'UI', label: 'focus' }, { value: 'YT', label: 'walkthrough' }], youtube: 'https://youtu.be/edazfwQMYgs', thumbnail: 'https://img.youtube.com/vi/edazfwQMYgs/hqdefault.jpg', palette: electric, motif: 'shield' },
  { id: 'photography', title: 'Photography', year: 'ONGOING', genre: 'VISUAL STORYTELLING', logline: 'A growing collection of frames, people and places seen through Bannu’s lens.', stack: ['Portraits', 'Street', 'Composition'], build: ['Building a personal visual archive and learning through every frame.', 'More photography projects will be added as the collection grows.'], features: ['Portrait photography', 'Visual composition', 'Personal archive'], metrics: [{ value: '∞', label: 'frames ahead' }], palette: cyan, motif: 'tenants' },
];
export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [
  { id: 'builder', title: 'Independent Builder', org: 'Bannu Digital', detail: 'Turning ideas into simple interfaces, apps and experiments.', laurel: 'Always building' },
  { id: 'camera', title: 'Photographer', org: 'Personal work', detail: 'Collecting moments and developing a visual style one frame at a time.', laurel: 'Behind the lens' },
];
export type Certification = { issuer: string; name: string; link: string };
export const certifications: Certification[] = [];
export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  { id: 'apps', title: 'App Development', subtitle: 'Mobile and desktop product ideas', skills: [{ name: 'UI Design', mono: 'UI' }, { name: 'App Concepts', mono: 'AP' }, { name: 'Fast Response', mono: 'FX' }] },
  { id: 'imgui', title: 'ImGui & Utilities', subtitle: 'Compact, responsive interfaces', skills: [{ name: 'ImGui', mono: 'IG' }, { name: 'C++', mono: 'C+' }, { name: 'Utility UI', mono: 'UT' }] },
  { id: 'creative', title: 'Photography', subtitle: 'Visual storytelling through the lens', skills: [{ name: 'Portraits', mono: 'PR' }, { name: 'Composition', mono: 'CO' }, { name: 'Visual Stories', mono: 'VS' }] },
];
export const skillEvidence: Record<string, string[]> = {};
export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
  { number: 1, title: 'Building Apps', period: 'Ongoing', synopsis: 'Exploring mobile, desktop and ImGui interfaces.', episodes: [{ code: 'S01 E01', title: 'JustMusic', description: 'A free music app direction for mobile and PC with a simple, fast UI.', tags: ['Music app', 'Mobile', 'PC'], runtime: 'In development', palette: electric }, { code: 'S01 E02', title: 'The Panel UI', description: 'A legitimate ImGui utility interface experiment focused on speed and clarity.', tags: ['ImGui', 'C++', 'UI'], runtime: 'In development', palette: cyan }] },
  { number: 2, title: 'Behind the Lens', period: 'Always', synopsis: 'Photography as a way to notice, frame and remember.', episodes: [{ code: 'S02 E01', title: 'The Photographer', description: 'Building a personal collection of portraits and visual stories.', tags: ['Photography', 'Portraits'], runtime: 'Ongoing', palette: blue }] },
];
export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [{ label: 'Main build', title: 'JustMusic', detail: 'Free music app for mobile + PC', palette: blue }, { label: 'Interface work', title: 'Panel UI', detail: 'Fast, compact and responsive', palette: electric }, { label: 'Creative side', title: 'Photography', detail: 'Frames from Bannu’s perspective', palette: cyan }];
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [{ kicker: 'Meet Bannu', title: 'Developer & Photographer.', lines: ['Building apps and collecting moments.'], chips: ['Apps', 'Photography'] }, { kicker: 'Main project', title: 'JustMusic.', lines: ['Simple UI. Fast response.', 'Completely free — no ads, no subscription.'], chips: ['Mobile', 'PC', 'Free'] }, { kicker: 'The visual side', title: 'Behind the lens.', lines: ['Photography is how I slow down and see details.'] }];
export type ProfileId = 'bannu' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export const viewerProfiles = [
  { id: 'bannu' as ProfileId, name: 'Bannu', blurb: 'Developer & photographer', color: '#38bdf8', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] as SectionId[] },
  { id: 'recruiter' as ProfileId, name: 'Work', blurb: 'Projects and skills first', color: '#60a5fa', order: ['originals', 'skills', 'about', 'journey', 'moments', 'picks', 'story'] as SectionId[] },
  { id: 'developer' as ProfileId, name: 'Builds', blurb: 'Apps and interface experiments', color: '#22d3ee', order: ['originals', 'skills', 'journey', 'about', 'moments', 'picks', 'story'] as SectionId[] },
  { id: 'creative' as ProfileId, name: 'Lens', blurb: 'Photography and visual stories', color: '#93c5fd', order: ['about', 'picks', 'moments', 'originals', 'journey', 'skills', 'story'] as SectionId[] },
];
export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Bannu', meta: 'Builder • Photographer', palette: blue }, journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} chapters`, palette: electric }, originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} projects`, palette: blue }, picks: { nav: 'Highlights', card: 'Highlights', meta: 'A quick look at my work', palette: cyan }, skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} focus areas`, palette: electric }, moments: { nav: 'Moments', card: 'Achievements', meta: `${achievements.length} current chapters`, palette: blue }, story: { nav: 'Contact', card: 'Let’s connect', meta: 'Discord • Instagram • Email', palette: cyan },
};

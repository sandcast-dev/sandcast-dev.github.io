import { getPermalink } from './utils/permalinks';

const GITHUB = 'https://github.com/sandcast-dev/sandcast';
const OPENSHELL = 'https://github.com/NVIDIA/openshell';

export const headerData = {
  links: [
    { text: 'Why', href: getPermalink('/#why') },
    { text: 'How it works', href: getPermalink('/#capture-build') },
    { text: 'Demos', href: getPermalink('/#demos') },
    { text: 'Guides', href: getPermalink('/docs/') },
  ],
  actions: [{ text: 'GitHub', href: GITHUB, target: '_blank', icon: 'tabler:brand-github' }],
};

export const footerData = {
  links: [
    {
      title: 'Documentation',
      links: [
        { text: 'Overview', href: getPermalink('/docs/') },
        { text: 'Quickstart', href: getPermalink('/docs/') },
        { text: 'Capture', href: getPermalink('/docs/') },
        { text: 'Build and verify', href: getPermalink('/docs/') },
        { text: 'Profiles', href: getPermalink('/docs/') },
      ],
    },
    {
      title: 'Project',
      links: [
        { text: 'GitHub', href: GITHUB },
        { text: 'Issues', href: `${GITHUB}/issues` },
        { text: 'Releases', href: `${GITHUB}/releases` },
      ],
    },
    {
      title: 'Related',
      links: [
        { text: 'OpenShell', href: OPENSHELL },
        { text: 'How it works', href: getPermalink('/#capture-build') },
        { text: 'OpenShell on this site', href: getPermalink('/#openshell') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'License (Apache 2.0)', href: `${GITHUB}/blob/main/LICENSE` }],
  socialLinks: [{ ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: GITHUB }],
  footNote: `
    Your project. Your tools. Your workflow.
  `,
};

/**
 * Central site configuration.
 * BrightPath Cleaning Co. is a FICTIONAL business created as a demo project
 * by LaunchWeb Studio. All contact details below are placeholders:
 *  - 555-01XX numbers are reserved for fictional use in North America.
 *  - The `.example` top-level domain is reserved and never resolves.
 */
export const site = {
  name: 'BrightPath Cleaning Co.',
  shortName: 'BrightPath',
  tagline: 'Residential & Commercial Cleaning',
  description:
    'BrightPath Cleaning Co. is a fictional residential and commercial cleaning company — a demo website designed and built by LaunchWeb Studio.',
  locale: 'en_US',
  agency: { name: 'LaunchWeb Studio' },
  isDemo: true,
  contact: {
    // Demo placeholders only — not a real phone number or inbox.
    phoneDisplay: '(555) 555-0142',
    phoneHref: 'tel:+15555550142',
    email: 'hello@brightpath.example',
    serviceArea: 'Sample service area (demo)',
    hours: 'Mon–Sat, 8:00 AM – 6:00 PM (sample hours)',
  },
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];

/**
 * Form integration.
 * Leave PUBLIC_FORM_ENDPOINT empty to keep the form in demo mode (nothing is sent).
 * Set it (e.g. a Formspree / Getform / Basin endpoint) to POST real submissions.
 */
export const formEndpoint: string = import.meta.env.PUBLIC_FORM_ENDPOINT ?? '';

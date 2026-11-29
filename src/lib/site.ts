export const siteMetadata = {
  siteUrl: 'https://www.riccardosirigu.com',
  title: 'Riccardo Sirigu',
  description:
    'Riccardo Sirigu is a CISSP and Offensive Security Director helping organizations build secure-by-design products.',
  author: 'Riccardo Sirigu',
  organization: {
    name: 'Abissi',
    url: 'https://www.abissi.eu/'
  },
  knowsAbout: [
    'Offensive Security',
    'Secure by Design',
    'Application Security',
    'Product Security',
    'Cyber Resilience Act',
    'Embedded and IoT Security'
  ],
  professionalProfiles: [
    'https://cyberstand.eu/experts/riccardo-sirigu',
    'https://genai.owasp.org/team/riccardo-sirigu/'
  ],
  social: {
    bluesky: 'https://bsky.app/profile/riccardosirigu.com',
    facebook: 'https://www.facebook.com/riccardo.sirigu',
    github: 'https://github.com/ricsirigu',
    instagram: 'https://www.instagram.com/ricsirigu',
    linkedin: 'https://www.linkedin.com/in/riccardosirigu',
    twitter: 'https://twitter.com/ricsirigu'
  }
} as const;

// Opt in on current positioning pages; protected articles and Resume retain siteMetadata.
export const securityEngineeringProfile = {
  description:
    'Riccardo Sirigu is a CISSP and Offensive Security Director at Abissi. His work in security engineering and assurance is grounded in software engineering, offensive security and product security.',
  knowsAbout: [
    'Software Engineering',
    'Security Engineering',
    'Security Assurance',
    'Offensive Security',
    'Secure by Design',
    'Application Security',
    'Product Security',
    'Cybersecurity Standardization',
    'Cyber Resilience Act',
    'Embedded and IoT Security'
  ]
} as const;

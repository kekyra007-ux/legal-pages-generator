export const LEGAL_PAGES = {
  privacyPolicy: { fileName: 'privacy-policy.html', label: 'Privacy Policy' },
  termsAndConditions: {
    fileName: 'terms-and-conditions.html',
    label: 'Terms and Conditions',
  },
  cookiePolicy: { fileName: 'cookie-policy.html', label: 'Cookie Policy' },
  disclaimer: { fileName: 'disclaimer.html', label: 'Disclaimer' },
  gdpr: { fileName: 'gdpr.html', label: 'GDPR' },
} as const;

export type LegalPageKey = keyof typeof LEGAL_PAGES;

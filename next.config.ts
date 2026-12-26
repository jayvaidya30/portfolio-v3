import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  // Pages from the previous version of the site now live on the home page
  redirects: async () =>
    ['/projects', '/experience', '/skills', '/hackathons', '/blog', '/blog/:slug'].map((source) => ({ source, destination: '/', permanent: false })),
};
export default config;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The homepage stays static. The résumé route runs on Netlify's Next.js runtime.
  // Netlify sets DEPLOY_ID for each build, so open tabs pick up a new release.
  deploymentId: process.env.DEPLOY_ID,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    '/api/resume': ['./content/resume/**/*'],
    '/api/resume/': ['./content/resume/**/*'],
  },
  outputFileTracingExcludes: {
    '/api/resume': ['./.data/**/*'],
    '/api/resume/': ['./.data/**/*'],
  },
};

export default nextConfig;

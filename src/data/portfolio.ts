import type { PortfolioData } from '@/types/portfolio';

const EMAIL = 'arundevkv1@gmail.com';
const PHONE = '+91 81299 25632';
const LINKEDIN = 'https://www.linkedin.com/in/arun-dev-k-v-658b7899';

/**
 * Portfolio content lives here so it can be reviewed and updated without
 * touching presentation components. Keep claims concrete, non-proprietary,
 * and consistent with the résumé in content/resume/.
 */
export const portfolio: PortfolioData = {
  profile: {
    name: 'Arun Dev K V',
    role: 'Senior React Native Engineer',
    location: 'Kochi, Kerala, India',
    headline: 'I build mobile apps that hold up in production.',
    intro:
      'I’m Arun, a senior React Native engineer in Kochi. I ship iOS and Android apps and look after what they depend on: sign-in, APIs, data, builds and releases.',
    about: [
      'I specialise in React Native, TypeScript and JavaScript. For more than nine years I have followed software past the screen, into native modules, authentication, backend services, databases and the pipelines that get an app onto someone’s phone.',
      'I’m most useful when the cause isn’t obvious: a login that only fails on Android, a build that works locally but won’t archive, a notification that never appears on one brand of phone. I trace the problem across each boundary until the evidence points to one place, then fix it there.',
    ],
    availability: 'Open to conversations about mobile engineering work',
    linkedin: LINKEDIN,
    email: EMAIL,
    phone: PHONE,
    contactLinks: [
      { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
      { label: 'Phone', value: PHONE, href: 'tel:+918129925632' },
      {
        label: 'WhatsApp',
        value: 'Send a message',
        href: 'https://wa.me/918129925632?text=Hi%20Arun%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.',
        external: true,
      },
      { label: 'LinkedIn', value: 'View profile', href: LINKEDIN, external: true },
    ],
  },
  facts: [
    { value: '9+ years', label: 'building production software' },
    { value: 'iOS and Android', label: 'from one React Native codebase' },
    { value: '10,000+ users', label: 'on a Node.js backend I modernised' },
  ],
  experience: [
    {
      id: 'zero-pixels',
      organization: 'Zero Pixels',
      location: 'Kochi, Kerala',
      period: 'Oct 2021 – present',
      roles: [{ title: 'Senior Software Developer', period: 'Oct 2021 – present' }],
      summary:
        'I build and maintain production React Native apps for iOS and Android, from feature delivery through to release and support.',
      highlights: [
        {
          label: 'Modernisation',
          text: 'Drive React Native upgrades across complex apps, resolving conflicts between Hermes, native modules, CocoaPods, Gradle, Kotlin, Xcode and the Android SDK and NDK.',
        },
        {
          label: 'Authentication',
          text: 'Engineer Auth0 sign-in with Universal Login, iOS Universal Links, Android App Links and token-aware API calls across several environments.',
        },
        {
          label: 'Interactive maps',
          text: 'Build account maps that load data by visible area, with clustering, location search, zoom-aware behaviour and marker rendering tuned for each platform.',
        },
        {
          label: 'Notifications',
          text: 'Deliver push through FCM, APNs and Notifee, covering foreground, background and terminated states, permissions, channels and device-vendor differences.',
        },
        {
          label: 'Release',
          text: 'Support repeatable delivery with Azure Pipelines, build variants, signing and provisioning, through TestFlight and Google Play.',
        },
        {
          label: 'Services and access',
          text: 'Integrate enterprise REST APIs with role- and policy-based access using RBAC and Open Policy Agent, and trace faults into Node.js, MongoDB, PostgreSQL and Oracle.',
        },
      ],
    },
    {
      id: 'pit-solutions',
      organization: 'PIT Solutions',
      location: 'Thiruvananthapuram, Kerala',
      period: 'Sep 2017 – Oct 2021',
      roles: [
        { title: 'Software Engineer', period: 'Dec 2018 – Oct 2021' },
        { title: 'Associate Software Engineer', period: 'Sep 2017 – Dec 2018' },
      ],
      summary:
        'I started my career here and grew from associate to software engineer, working on mobile, frontend and backend code for client projects.',
      highlights: [
        {
          label: 'Backend modernisation',
          text: 'Improved performance and upgraded versions on a live, legacy Node.js application serving more than 10,000 users.',
        },
        {
          label: 'Application delivery',
          text: 'Turned product requirements into maintainable JavaScript applications, and diagnosed issues across client, API and data layers.',
        },
      ],
    },
  ],
  capabilities: [
    {
      id: 'mobile',
      title: 'React Native and mobile',
      description:
        'The centre of my work: cross-platform features, framework upgrades, native module compatibility, navigation, maps, permissions and performance.',
      technologies: [
        'React Native',
        'TypeScript',
        'JavaScript',
        'React',
        'Hermes',
        'React Navigation',
        'Reanimated',
        'React Native Maps',
      ],
    },
    {
      id: 'native-release',
      title: 'Native builds and release',
      description: 'Archives, signing, entitlements, build variants, versioning and store testing tracks.',
      technologies: ['Xcode', 'CocoaPods', 'Gradle', 'Kotlin tooling', 'TestFlight', 'Google Play', 'Azure Pipelines'],
    },
    {
      id: 'identity',
      title: 'Identity and access',
      description: 'Sign-in journeys, callbacks, deep links, token lifecycle and policy-based authorisation.',
      technologies: ['Auth0', 'OAuth 2.0 / OIDC', 'Universal Links', 'Android App Links', 'RBAC', 'Open Policy Agent'],
    },
    {
      id: 'backend',
      title: 'Backend and APIs',
      description: 'REST contracts, authenticated requests, error handling, traceable logs and service integration.',
      technologies: ['Node.js', 'REST APIs', 'Pino', 'Azure DevOps'],
    },
    {
      id: 'data',
      title: 'Data',
      description: 'Queries, stored procedures, pagination and filtering, schema permissions and migrations.',
      technologies: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Oracle', 'SQL'],
    },
    {
      id: 'reliability',
      title: 'Notifications and diagnostics',
      description: 'Push behaviour, crash diagnosis, analytics and logs that explain what a device did.',
      technologies: ['Firebase Cloud Messaging', 'APNs', 'Notifee', 'React Native Firebase', 'Heap'],
    },
  ],
  learning: {
    text: 'I have working knowledge of C# and .NET, and I’m building on it to cover more of the path from app to database.',
    technologies: ['C#', '.NET', 'ASP.NET Core', 'Automated mobile testing'],
  },
  fieldNotes: [
    {
      id: 'rn-upgrades',
      title: 'Upgrading React Native',
      problem:
        'One version bump can change JavaScript behaviour, native build settings, SDK requirements and third-party modules all at once.',
      approach:
        'I map what is affected before touching the version: release changes, native module support, CocoaPods and Gradle requirements. Then I upgrade in small, reviewable steps and check both platforms at each one.',
      takeaway: 'Shared code does not mean shared behaviour. Test iOS and Android separately.',
      technologies: ['React Native', 'Hermes', 'CocoaPods', 'Gradle'],
    },
    {
      id: 'auth0',
      title: 'Fixing sign-in across app and browser',
      problem:
        'A mobile login crosses the app, the browser, the identity provider and the API. It can fail at any handover and look the same to the user.',
      approach:
        'I verify each handover on its own: tenant settings, environment values, Universal Links and App Links, SDK callbacks, token state, and finally the API’s response.',
      takeaway: 'A valid token doesn’t prove the redirect, the audience or the backend is right.',
      technologies: ['Auth0', 'OAuth 2.0 / OIDC', 'Universal Links', 'App Links'],
    },
    {
      id: 'signing',
      title: 'Diagnosing build and signing failures',
      problem:
        'An app that runs locally can still refuse to archive, sign, install or distribute when certificates, entitlements or variants drift apart.',
      approach:
        'I read the full build output, find the first phase that failed, and compare its target and environment settings. Signing assets get checked before any application code changes.',
      takeaway: 'The useful error usually appears well before the last one.',
      technologies: ['Xcode', 'Code signing', 'Gradle', 'TestFlight'],
    },
    {
      id: 'notifications',
      title: 'Making push notifications dependable',
      problem:
        'The same push can behave differently depending on app state, OS version, permissions and phone manufacturer.',
      approach:
        'I separate “did it arrive?” from “was it shown?”, compare payloads with device state, check permissions and channels, and reproduce the fault on physical devices.',
      takeaway: 'Test foreground, background and terminated states as three different features.',
      technologies: ['FCM', 'APNs', 'Notifee', 'React Native Firebase'],
    },
    {
      id: 'mobile-cicd',
      title: 'Making releases repeatable',
      problem:
        'Manual versioning, environment selection and signing let development, staging and production drift apart.',
      approach:
        'I trace every input that can change between builds, then make versions, environment files, build variants and signing steps explicit in the pipeline.',
      takeaway: 'A good pipeline shows you what it built, not only that it finished.',
      technologies: ['Azure Pipelines', 'Yarn', 'Xcode', 'Gradle'],
    },
  ],
  education: [
    {
      period: '2014 – 2017',
      title: 'Master of Computer Applications',
      institution: 'Cochin University of Science and Technology (CUSAT)',
    },
    {
      period: '2011 – 2014',
      title: 'Bachelor of Science in Mathematics',
      institution: 'St. Berchmans College, Changanacherry',
      note: 'NCC “C” Certificate',
    },
    {
      period: 'March 2018',
      title: 'Microsoft Certified Professional',
      institution: 'Microsoft',
    },
  ],
};

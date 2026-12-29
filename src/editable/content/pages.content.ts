import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Articles and business listings',
      description: 'Read the latest articles and find local businesses by category, with new posts added as they are published.',
      openGraphTitle: 'Articles and business listings',
      openGraphDescription: 'Read the latest articles and find local businesses by category.',
      keywords: ['articles', 'guides', 'business listings', 'business directory'],
    },
    hero: {
      title: 'Explore now',
      // Middle part is rendered as a link to all articles.
      description: ['Pick up practical', 'stories', 'and find businesses worth knowing, sorted by the topics you care about.'],
    },
    intro: {
      paragraphs: ['Articles and business listings in one place, newest first.'],
    },
    fresh: {
      title: 'Freshly published',
      description: 'The newest articles, straight from our writers and contributors.',
      empty: 'No articles have been published yet. New ones appear here as soon as they go live.',
    },
    featured: { title: 'Featured posts' },
    listings: {
      title: 'Business listings',
      description: 'Contact details, locations and photos for each business.',
    },
    more: { title: 'More stories' },
    subscribe: {
      title: 'Get access to fresh content - subscribe now!',
      points: [
        { title: 'Read the latest articles', body: 'Guides, advice and stories, newest first. Filter them by category.', href: '/article' },
        { title: 'Find a business', body: 'Look up addresses, phone numbers and websites in the listings.', href: '/listing' },
        { title: 'Search everything', body: 'One search covers every article and listing on the site.', href: '/search' },
      ],
    },
  },
  about: {
    title: `About ${slot4BrandConfig.siteName}`,
    description: 'We publish articles and business listings, and keep both easy to browse.',
    paragraphs: [
      'Articles cover practical topics such as business, health, technology, travel and the home. Each one is filed under a category, so you can follow a subject instead of scrolling past the rest.',
      'Business listings give you the details you need to get in touch: location, phone number, website and photos where the business has supplied them.',
    ],
    values: [
      { title: 'Articles', description: 'Guides and stories, newest first.', href: '/article', action: 'Read articles' },
      { title: 'Business listings', description: 'Companies and services with their contact details.', href: '/listing', action: 'Browse listings' },
      { title: 'Get in touch', description: 'Questions, corrections or a listing to add.', href: '/contact', action: 'Contact us' },
    ],
  },
  contact: {
    title: 'Contact us',
    description: 'Ask a question, report a mistake, or tell us about an article or listing you want published.',
    formTitle: 'Send a message',
  },
  search: {
    metadata: {
      title: 'Search',
      description: 'Search articles and business listings by keyword, category and type.',
    },
    hero: {
      title: 'Search',
      placeholder: 'Keyword, topic or business name',
    },
    resultsTitle: 'Latest posts',
  },
  create: {
    metadata: {
      title: 'Write a draft',
      description: 'Write an article or listing draft and keep it in this browser.',
    },
    locked: {
      title: 'Log in to write',
      description: 'You need an account on this device to write and keep drafts.',
    },
    hero: {
      title: 'Write a draft',
      description: 'Drafts are kept in this browser only. To have one published, send it to us from the contact page.',
    },
    formTitle: 'Draft details',
    submitLabel: 'Save draft',
    successTitle: 'Draft saved in this browser.',
  },
  auth: {
    login: {
      metadataDescription: 'Log in to write drafts and comment.',
      title: 'Welcome back',
      description: 'Accounts are stored in this browser, so log in on the device where you signed up.',
      formTitle: 'Log in',
      submitLabel: 'Log in',
      noAccount: 'No account on this device matches that email and password. Check them, or sign up.',
      success: 'Logged in. Taking you to the homepage.',
      createCta: 'Sign up',
    },
    signup: {
      metadataDescription: 'Create an account to write drafts.',
      title: 'Join in',
      description: 'Your account is stored in this browser. Choose a password you do not use anywhere else.',
      formTitle: 'Sign up',
      submitLabel: 'Sign up',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created. Taking you to the homepage.',
      loginCta: 'Log in',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Suggested articles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit Official Site',
    },
  },
} as const

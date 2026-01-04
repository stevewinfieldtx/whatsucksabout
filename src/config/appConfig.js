// APP CONFIGURATION
// Change this ONE file to switch between WhatSucksAbout and WhatsCoolAbout

export const APP_MODE = 'sucks'; // 'sucks' or 'cool'

const configs = {
  sucks: {
    appName: 'WhatSucksAbout',
    tagline: 'The brutal truth about everything.',
    domain: 'whatsucksabout.com',
    
    // Colors
    colors: {
      primary: '#e63946',      // Red
      primaryLight: '#ff4757',
      primaryBg: 'rgba(230, 57, 70, 0.15)',
      accent: '#ff6b6b',
    },
    
    // Copy
    copy: {
      listTitle: 'What Sucks',
      listEmoji: '💀',
      itemCount: '15 things that suck',
      ctaButton: 'Show Me What Sucks',
      premiumTitle: 'The Full Truth',
      premiumDesc: 'Get 15-20 detailed points on what actually sucks',
    },
    
    // Prompt for AI
    prompt: (topic, category) => `List 15-20 specific, factual things that suck about ${topic} (${category}). 
Be direct and honest. No fluff, no sugar-coating. 
Each point should be a real, defensible criticism.
Format as a JSON array of strings.`,

    // Subscription
    revenueCatApiKey: 'YOUR_SUCKS_REVENUECAT_KEY',
    entitlementId: 'sucks_premium',
    otherAppEntitlement: 'cool_premium',
    otherAppName: 'WhatsCoolAbout',
    bundlePrice: '$2.50',
  },
  
  cool: {
    appName: 'WhatsCoolAbout',
    tagline: 'The awesome truth about everything.',
    domain: 'whatscoolabout.com',
    
    // Colors
    colors: {
      primary: '#10b981',      // Green
      primaryLight: '#34d399',
      primaryBg: 'rgba(16, 185, 129, 0.15)',
      accent: '#6ee7b7',
    },
    
    // Copy
    copy: {
      listTitle: "What's Cool",
      listEmoji: '✨',
      itemCount: '15 cool things',
      ctaButton: "Show Me What's Cool",
      premiumTitle: 'The Full Story',
      premiumDesc: 'Get 15-20 detailed points on what makes this awesome',
    },
    
    // Prompt for AI
    prompt: (topic, category) => `List 15-20 specific, factual things that are cool/great about ${topic} (${category}). 
Be genuine and specific. No generic praise.
Each point should be a real, defensible positive.
Format as a JSON array of strings.`,

    // Subscription
    revenueCatApiKey: 'YOUR_COOL_REVENUECAT_KEY',
    entitlementId: 'cool_premium',
    otherAppEntitlement: 'sucks_premium',
    otherAppName: 'WhatSucksAbout',
    bundlePrice: '$2.50',
  },
};

export const config = configs[APP_MODE];

// Shared config
export const shared = {
  pricing: {
    single: '$5/month',
    bundle: '$7.50/month',
    addon: '$2.50/month',
  },
  freeViewLimit: 10,
  categories: [
    { id: 'zodiac', label: 'Zodiac Signs', icon: '♈' },
    { id: 'mbti', label: 'MBTI Types', icon: '🧠' },
    { id: 'enneagram', label: 'Enneagram', icon: '🔢' },
    { id: 'cities', label: 'Cities', icon: '🏙️' },
    { id: 'sports', label: 'Sports Teams', icon: '🏈' },
    { id: 'tech', label: 'Tech Companies', icon: '💻' },
    { id: 'products', label: 'Products', icon: '📦' },
    { id: 'community', label: 'Community', icon: '👥', subscriberOnly: true },
  ],
};

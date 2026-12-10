export const GAME = {
  id: 'flit',
  name: 'Flit',
  author: 'Gabriel Longshaw',

  title: 'Flit | One-Tap Flapping Game',
  description: 'A simple one-tap flapping game. Tap to flap, slip through the pillars, earn coins, unlock birds, hats and worlds, and climb the leaderboard.',
  manifestDescription: 'A simple one-tap flapping game. Earn coins, shop for birds, hats and worlds, and climb the leaderboard.',
  keywords: 'Flit, flapping game, one tap game, bird game, web game, browser game, Gabriel Longshaw',
  tagline: "Tap. Flap. Don't stop.",
  siteUrl: 'https://www.gabriellongshaw.co.uk/projects/Flit/',
  preview: { width: 1200, height: 630, alt: 'Flit: a bird flying over a city skyline with a Play button' },
  orientation: null,

  playPath: 'play/',
  guide: false,

  theme: { light: '#fff6ee', dark: '#1a0f14', accent: '#f97316' },
  toast: {
    light: '--bg:#ffffff;--fg:#2a1410;--meta:rgba(42,20,16,.7);--line:#f7dcc7;--soft:#ffe6d2;--soft-hover:#ffd5b8;--accent:#c2410c;--on-accent:#ffffff;--shadow:0 10px 30px rgba(249,115,22,.2),0 2px 8px rgba(42,20,16,.08)',
    dark: '--bg:#2d1a22;--fg:#ffeadb;--meta:rgba(255,234,219,.6);--line:#4a2a33;--soft:#3a2029;--soft-hover:#4a2a35;--accent:#f97316;--on-accent:#2a1410;--shadow:0 10px 30px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.3)'
  },

  firestore: false,
  apiUrl: 'https://flit-tau.vercel.app/api/game',
  origins: ['https://flit-tau.vercel.app'],

  csp: { play: null },

  release: { repo: 'gabriellongshaw/Flit', tagPrefix: 'v' },

  copy: {
    players: 'players',
    lookDesc: 'Your bird colour, hat, pillars and world',
    lookAria: 'Bird look',
    shopDescription: 'Customise your Flit bird with colours, hats, pillars and worlds.'
  },
  messages: {
    saveError: {
      anon: 'Guest saves are not enabled yet. Sign in to save your coins.',
      server: 'The server could not load your save. Try again soon.',
      offline: 'Could not reach the server. Check your connection.'
    }
  },

  overrides: []
};
/**
 * LS Tech Website — Configuration File
 * =====================================
 * यहाँ अपनी सारी जानकारी बदलें।
 * Code में और कहीं जाने की जरूरत नहीं।
 */
const SITE_CONFIG = {

  // ─── Basic Info ─────────────────────────────────────────────
  siteName: "LS Tech",
  creatorName: "LS Tech",
  defaultLang: "hi",   // "hi" या "en"
  version: "3.0.0",
  lastUpdated: "2026-07-20",
  featuredProjectId: "proj1",
  featuredVideoId: "video1",

  // ─── Social & Contact Links ──────────────────────────────────
  youtubeChannel: "https://www.youtube.com/@nursarykids2002",  // ← YouTube Channel
  whatsappNumber: "+919340029890",                          // ← WhatsApp Number
  email: "Lakesh2002@gmail.com",                             // ← Email
  instagram: "https://instagram.com/lstech",              // ← Instagram link (न हो तो "" रखें)
  facebook: "https://facebook.com/lstech",                // ← Facebook link (न हो तो "" रखें)

  // ─── WhatsApp Default Message ────────────────────────────────
  whatsappMessage: "नमस्ते LS Tech, मैंने आपकी website देखी। मुझे आपसे एक digital project या YouTube के बारे में बात करनी है।",

  // ─── Web3Forms Access Key (Contact Form) ─────────────────────
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",

  // ─── Google AdSense ────────────────────────────────
  adsensePublisherId: "pub-XXXXXXXXXXXXXXXXXX",  // ← अपना real Publisher ID डालें
  adsenseEnabled: false,                          // ← AdSense approve होने पर true करें

  // AdSense Ad Unit IDs (हर ad placement का अलग slot ID)
  adsenseSlots: {
    afterHero:    "XXXXXXXXXX",  // ← Hero के नीचे ad
    afterVideos:  "XXXXXXXXXX",  // ← Videos के बाद ad
    inBlog:       "XXXXXXXXXX",  // ← Blog section में ad
  },

  // ─── Blog / Journal Settings ───────────────────────────
  blogEnabled: true,
  blogAdminPassword: "lstech2026",

  // ─── YouTube Channel ID ────────────────────────────────
  youtubeChannelId: "",

  // ─── References to external datasets ───────────────────
  // These will fall back on VIDEOS_DATA and PROJECTS_DATA
  videos: typeof VIDEOS_DATA !== 'undefined' ? VIDEOS_DATA : [],
  projects: typeof PROJECTS_DATA !== 'undefined' ? PROJECTS_DATA : []
};

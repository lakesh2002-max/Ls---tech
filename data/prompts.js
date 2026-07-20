/**
 * LS Tech — AI Prompt Library Data
 * ==================================
 * Admin panel से भी prompts add कर सकते हैं।
 */

const PROMPTS_DATA = [
  // ─── YouTube ────────────────────────────────────────────────
  {
    id: "yt1",
    category: "YouTube",
    titleHi: "YouTube Video Script",
    titleEn: "YouTube Video Script",
    promptHi: "मुझे [विषय] पर एक हिंदी YouTube video की script लिखो। Video 3-5 मिनट की हो। शुरुआत में hook हो, बीच में main content, और अंत में call-to-action हो। बच्चों के लिए simple भाषा में।",
    promptEn: "Write a Hindi YouTube video script on [topic]. Video should be 3-5 minutes. Start with a hook, main content in middle, and end with call-to-action. Use simple language for kids.",
    tags: ["YouTube", "Script", "Hindi"]
  },
  {
    id: "yt2",
    category: "YouTube",
    titleHi: "Thumbnail के लिए Text Ideas",
    titleEn: "Thumbnail Text Ideas",
    promptHi: "मेरी YouTube video का topic है [विषय]। मुझे 5 thumbnail text ideas दो जो: छोटे हों (3-5 शब्द), bold और catchy हों, Hindi में हों, और बच्चों को attract करें।",
    promptEn: "My YouTube video topic is [topic]. Give me 5 thumbnail text ideas that are: short (3-5 words), bold and catchy, in Hindi, and attract kids.",
    tags: ["YouTube", "Thumbnail", "Design"]
  },
  {
    id: "yt3",
    category: "YouTube",
    titleHi: "Video Title और Description",
    titleEn: "Video Title & Description",
    promptHi: "मेरी YouTube video [विषय] पर है। मुझे दो: 1. 5 SEO-friendly Hindi titles (emojis के साथ) 2. एक 150-200 शब्दों की Hindi description जिसमें keywords हों और subscribe करने के लिए कहा गया हो।",
    promptEn: "My YouTube video is about [topic]. Give me: 1. 5 SEO-friendly Hindi titles (with emojis) 2. A 150-200 word Hindi description with keywords and a subscribe call-to-action.",
    tags: ["YouTube", "SEO", "Title"]
  },
  // ─── Kids Learning ──────────────────────────────────────────
  {
    id: "kids1",
    category: "Kids",
    titleHi: "बच्चों की कहानी",
    titleEn: "Kids Story",
    promptHi: "3-6 साल के बच्चों के लिए [विषय] पर एक मजेदार हिंदी कहानी लिखो। कहानी में एक नैतिक सीख हो, जानवरों या cartoon characters हों, और बहुत simple भाषा हो। 200-300 शब्दों में।",
    promptEn: "Write a fun Hindi story for 3-6 year old kids about [topic]. The story should have a moral, include animals or cartoon characters, and use very simple language. In 200-300 words.",
    tags: ["Kids", "Story", "Learning"]
  },
  {
    id: "kids2",
    category: "Kids",
    titleHi: "बच्चों के लिए Quiz Questions",
    titleEn: "Kids Quiz Questions",
    promptHi: "बच्चों (5-8 साल) के लिए [विषय] पर 10 आसान quiz questions बनाओ। हर question के साथ 3 options हों (A, B, C) और सही answer बताओ। Hindi में लिखो।",
    promptEn: "Create 10 easy quiz questions for kids (5-8 years) about [topic]. Each question should have 3 options (A, B, C) and indicate the correct answer. Write in Hindi.",
    tags: ["Kids", "Quiz", "Educational"]
  },
  {
    id: "kids3",
    category: "Kids",
    titleHi: "Rhyme / Poem for Kids",
    titleEn: "Rhyme / Poem for Kids",
    promptHi: "[विषय] पर बच्चों के लिए एक छोटी Hindi rhyme / poem लिखो। 4-6 stanzas हों, हर stanza में 4 lines हों, rhyming हो, और याद करने में आसान हो।",
    promptEn: "Write a short Hindi rhyme/poem for kids about [topic]. 4-6 stanzas, 4 lines each, should rhyme and be easy to memorize.",
    tags: ["Kids", "Poem", "Rhyme"]
  },
  // ─── AI ─────────────────────────────────────────────────────
  {
    id: "ai1",
    category: "AI",
    titleHi: "किसी चीज़ को समझाओ",
    titleEn: "Explain Something Simply",
    promptHi: "[विषय] को एक 10 साल के बच्चे को कैसे समझाओगे? Simple Hindi में, examples के साथ, और बिना technical terms के समझाओ।",
    promptEn: "How would you explain [topic] to a 10-year-old? Use simple Hindi with examples and no technical terms.",
    tags: ["AI", "Explain", "Learning"]
  },
  {
    id: "ai2",
    category: "AI",
    titleHi: "Blog Post लिखना",
    titleEn: "Write a Blog Post",
    promptHi: "[विषय] पर एक Hindi blog post लिखो। Structure: Title, Introduction (2 lines), Main Points (3-5 headings with content), Conclusion। 400-500 शब्दों में, simple और conversational tone में।",
    promptEn: "Write a Hindi blog post on [topic]. Structure: Title, Introduction (2 lines), Main Points (3-5 headings with content), Conclusion. In 400-500 words, simple and conversational tone.",
    tags: ["AI", "Blog", "Writing"]
  },
  {
    id: "ai3",
    category: "AI",
    titleHi: "Product / App का Description",
    titleEn: "Product / App Description",
    promptHi: "मेरा [App/Product का नाम] एक [type] है जो [main feature] करता है। इसके लिए लिखो: 1. एक tagline (10 शब्दों से कम) 2. एक 50 शब्दों का description 3. 5 key features (bullet points में)। Hindi में।",
    promptEn: "My [App/Product name] is a [type] that does [main feature]. Write: 1. A tagline (under 10 words) 2. A 50-word description 3. 5 key features (bullet points). In Hindi.",
    tags: ["AI", "Product", "Marketing"]
  },
  // ─── Website ─────────────────────────────────────────────────
  {
    id: "web1",
    category: "Website",
    titleHi: "Website का Content",
    titleEn: "Website Content",
    promptHi: "मेरी website [website का नाम] है। यह [description] के बारे में है। मुझे लिखो: 1. Hero Section heading और subheading 2. About section का 3-4 lines का paragraph 3. 3 main services के titles और short descriptions। Hindi में।",
    promptEn: "My website is [website name] about [description]. Write: 1. Hero section heading and subheading 2. About section paragraph (3-4 lines) 3. 3 main services with titles and short descriptions. In Hindi.",
    tags: ["Website", "Content", "Copy"]
  },
  {
    id: "web2",
    category: "Website",
    titleHi: "SEO Meta Description",
    titleEn: "SEO Meta Description",
    promptHi: "मेरी website [URL/नाम] [विषय] के बारे में है। मुझे लिखो: 1. SEO title (60 characters से कम) 2. Meta description (150 characters से कम) 3. 5-7 main keywords। Hindi और English दोनों में।",
    promptEn: "My website [URL/name] is about [topic]. Write: 1. SEO title (under 60 characters) 2. Meta description (under 150 characters) 3. 5-7 main keywords. In both Hindi and English.",
    tags: ["Website", "SEO", "Meta"]
  },
  // ─── General ─────────────────────────────────────────────────
  {
    id: "gen1",
    category: "General",
    titleHi: "WhatsApp Message",
    titleEn: "WhatsApp Message",
    promptHi: "मुझे [विषय] के बारे में एक professional लेकिन friendly WhatsApp message लिखो। Hindi में, short (3-5 lines), polite tone में, और एक clear request के साथ।",
    promptEn: "Write a professional yet friendly WhatsApp message about [topic]. In Hindi, short (3-5 lines), polite tone, with a clear request.",
    tags: ["General", "WhatsApp", "Communication"]
  },
  {
    id: "gen2",
    category: "General",
    titleHi: "Email लिखना",
    titleEn: "Write an Email",
    promptHi: "[विषय] पर एक professional Hindi email लिखो। Include: Subject line, Greeting, Main body (3-4 paragraphs), Closing। Formal लेकिन simple भाषा में।",
    promptEn: "Write a professional Hindi email about [topic]. Include: Subject line, Greeting, Main body (3-4 paragraphs), Closing. Formal but simple language.",
    tags: ["General", "Email", "Professional"]
  }
];

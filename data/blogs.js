/**
 * LS Tech — Blog Posts Data
 * ==========================
 * यहाँ अपने blog posts add करें।
 * Admin Panel से भी posts add हो सकती हैं।
 *
 * नया post add करने का format:
 * {
 *   id: "post4",           ← unique ID (हर post का अलग)
 *   titleHi: "Hindi Title",
 *   titleEn: "English Title",
 *   category: "AI",        ← YouTube / AI / Kids / General / Website
 *   date: "2026-07-19",    ← YYYY-MM-DD format
 *   excerptHi: "Short preview...",
 *   excerptEn: "Short preview...",
 *   contentHi: "पूरा content यहाँ...",
 *   contentEn: "Full content here...",
 *   published: true
 * }
 */

const BLOG_POSTS = [
  {
    id: "post1",
    titleHi: "AI की मदद से YouTube Channel कैसे शुरू करें?",
    titleEn: "How to Start a YouTube Channel with AI Help?",
    category: "AI",
    date: "2026-07-01",
    excerptHi: "मैंने AI tools की मदद से अपना YouTube channel शुरू किया। जानें कि script, thumbnail और ideas के लिए AI का इस्तेमाल कैसे करें।",
    excerptEn: "I started my YouTube channel with the help of AI tools. Learn how to use AI for scripts, thumbnails and ideas.",
    contentHi: `<p>जब मैंने YouTube channel शुरू करने का सोचा, तो मुझे नहीं पता था कि कहाँ से शुरू करूं। तब AI tools ने मेरी मदद की।</p>

<h3>🤖 AI से Script लिखना</h3>
<p>पहले मैं खुद script लिखता था — बहुत समय लगता था। अब AI tool को बोलता हूं: "बच्चों के लिए जानवरों के नाम पर 2 मिनट की video script लिखो" — और script तैयार!</p>

<h3>🖼️ Thumbnail Ideas</h3>
<p>AI से thumbnail के लिए background, text और colors के ideas मिलते हैं। फिर Canva में बनाता हूं।</p>

<h3>💡 Video Ideas</h3>
<p>हर हफ्ते नए video topics के लिए AI से पूछता हूं। यह बहुत काम की चीज है।</p>

<p><strong>मेरी सलाह:</strong> AI को अपना assistant मानो, अपना काम करने वाला नहीं। खुद की आवाज और style हमेशा बनाए रखो।</p>`,
    contentEn: `<p>When I thought of starting a YouTube channel, I didn't know where to begin. That's when AI tools helped me.</p>

<h3>🤖 Writing Scripts with AI</h3>
<p>I used to write scripts myself — it took a lot of time. Now I tell an AI tool: "Write a 2-minute video script about animal names for kids" — and the script is ready!</p>

<h3>🖼️ Thumbnail Ideas</h3>
<p>AI gives ideas for thumbnail background, text and colors. Then I create it in Canva.</p>

<h3>💡 Video Ideas</h3>
<p>Every week I ask AI for new video topic ideas. It's very helpful.</p>

<p><strong>My advice:</strong> Think of AI as your assistant, not your replacement. Always keep your own voice and style.</p>`,
    published: true
  },
  {
    id: "post2",
    titleHi: "बच्चों के लिए Learning Videos बनाने का तरीका",
    titleEn: "How to Make Learning Videos for Kids",
    category: "Kids",
    date: "2026-07-10",
    excerptHi: "बच्चों के videos बनाना आसान नहीं है। लेकिन कुछ simple tips से आप बहुत अच्छे educational videos बना सकते हैं।",
    excerptEn: "Making videos for kids is not easy. But with some simple tips, you can create great educational videos.",
    contentHi: `<p>बच्चों के लिए videos बनाना एक बड़ी जिम्मेदारी है। मैंने काफी experiment करके कुछ चीजें सीखी हैं।</p>

<h3>👶 बच्चों का ध्यान कैसे रखें?</h3>
<p>बच्चे बहुत जल्दी ध्यान भटकाते हैं। इसलिए:<br>
• हर video 3-5 मिनट से ज्यादा न हो<br>
• रंगीन और bright visuals हों<br>
• आवाज़ साफ और धीमी हो<br>
• हर 30 सेकंड में कुछ नया दिखे</p>

<h3>📚 Topics जो बच्चों को पसंद हैं</h3>
<p>मेरे channel पर सबसे ज्यादा देखे जाने वाले videos:<br>
• जानवरों के नाम<br>
• गाड़ियों के नाम<br>
• शरीर के अंग<br>
• पहाड़े और गिनती</p>

<h3>🎵 Background Music</h3>
<p>Soft, instrumental music बच्चों को video में engage रखती है। YouTube Audio Library से free music मिलती है।</p>`,
    contentEn: `<p>Making videos for kids is a big responsibility. I've learned some things through a lot of experimentation.</p>

<h3>👶 How to Keep Kids Engaged?</h3>
<p>Kids get distracted quickly. So:<br>
• Keep each video to 3-5 minutes max<br>
• Use colorful and bright visuals<br>
• Keep voice clear and slow<br>
• Show something new every 30 seconds</p>

<h3>📚 Topics Kids Love</h3>
<p>Most watched videos on my channel:<br>
• Animal names<br>
• Vehicle names<br>
• Body parts<br>
• Tables and numbers</p>

<h3>🎵 Background Music</h3>
<p>Soft, instrumental music keeps kids engaged. Free music is available from YouTube Audio Library.</p>`,
    published: true
  },
  {
    id: "post3",
    titleHi: "LS Tech Website कैसे बनाई — मेरी पहली Website Journey",
    titleEn: "How I Made LS Tech Website — My First Website Journey",
    category: "Website",
    date: "2026-07-19",
    excerptHi: "मैंने AI की मदद से अपनी पहली website बनाई। यह मेरा अनुभव है — challenges, सीख और आगे के plans।",
    excerptEn: "I built my first website with AI help. Here's my experience — challenges, learnings and future plans.",
    contentHi: `<p>Website बनाना मेरे लिए बिल्कुल नया था। मुझे HTML का थोड़ा बहुत पता था, लेकिन पूरी website? वो बड़ी बात थी।</p>

<h3>🤖 AI की मदद</h3>
<p>AI की मदद से design करना, HTML/CSS लिखना और JavaScript को समझना — सब कुछ बहुत आसान हो गया। AI ने न सिर्फ code लिखा, बल्कि समझाया भी।</p>

<h3>😓 Challenges</h3>
<p>• Mobile पर सही दिखे — यह सबसे बड़ी challenge थी<br>
• Hindi font सही load हो<br>
• YouTube thumbnails कहाँ से आएंगे<br>
• Contact form कैसे काम करेगा</p>

<h3>✅ सीखी गई बातें</h3>
<p>• CSS variables से design बदलना आसान होता है<br>
• Mobile first design करना चाहिए<br>
• जो नहीं आता, AI से पूछो<br>
• Simple रहो, complicated मत बनाओ</p>

<p>यह website अभी भी improve हो रही है। आप जो देख रहे हैं वो मेरी learning journey का हिस्सा है।</p>`,
    contentEn: `<p>Building a website was completely new for me. I knew a little HTML, but a full website? That was a big deal.</p>

<h3>🤖 AI Help</h3>
<p>With AI help, designing, writing HTML/CSS and understanding JavaScript — everything became much easier. AI not only wrote code but also explained it.</p>

<h3>😓 Challenges</h3>
<p>• Looking right on mobile — this was the biggest challenge<br>
• Hindi font loading correctly<br>
• Where will YouTube thumbnails come from<br>
• How will the contact form work</p>

<h3>✅ Things I Learned</h3>
<p>• CSS variables make changing design easy<br>
• Design mobile first<br>
• Ask AI what you don't know<br>
• Stay simple, don't overcomplicate</p>

<p>This website is still improving. What you're seeing is part of my learning journey.</p>`,
    published: true
  }
];

# LS Tech — Customization & Management Guide

This guide describes how to customize content, translate labels, and manage data files without database costs.

---

## 1. Changing Contact Information & APIs
All global settings are defined inside: `data/config.js`.

* **YouTube Channel**: Update `youtubeChannel` with your channel URL.
* **WhatsApp Link**: Change `whatsappNumber` (e.g. `+919340029890`) and `whatsappMessage` default content.
* **Email**: Edit `email` string (e.g., `Lakesh2002@gmail.com`).
* **Web3Forms Key**: Sign up for free at [Web3Forms](https://web3forms.com/) to get your access key, then replace `web3formsKey` values. If empty, the contact form automatically falls back to a WhatsApp click format.

---

## 2. Managing the Blog Engine
The website includes an offline Admin Blog Panel.

### Accessing Admin panel:
1. Scroll down to the bottom footer of your live website.
2. Click on the lock (🔐) icon at the very end of the footer text.
3. Enter the password: `lstech2026` (You can modify this password inside `data/config.js` in the `blogAdminPassword` variable).
4. The admin layout will slide open, allowing you to write posts, format with HTML tags, edit draft contents, or delete items.

### Saving / Backup Local Blogs:
Because blogs are saved inside the browser's `localStorage` to avoid hosting database expenses, clearing browser cache will erase them. To save them permanently:
1. Inside the Admin Panel, click on **Export JSON**.
2. Copy the generated JSON block.
3. Open `data/blogs.js` and paste it inside the `BLOGS_DATA` array (or replace it entirely).
4. Save and deploy. Your blogs are now permanently bundled with your website for all visitors!

---

## 3. Customizing Videos Catalog
To add new videos, update `data/videos.js`. Add a JSON object with:
```js
{
  id: "video7",
  videoId: "YOUR_YOUTUBE_VIDEO_ID",
  titleHi: "शीर्षक हिंदी में",
  titleEn: "Title in English",
  descHi: "विवरण हिंदी में",
  descEn: "Description in English",
  category: "kids" // Or "learning"
}
```

---

## 4. Customizing Projects
To update your project portfolio, modify `data/projects.js`. Specify:
- `id`: unique ID (e.g. `proj1`)
- `image`: Relative path to a screenshot image (e.g., `./assets/images/projects/trader-diary.png`)
- `titleHi` / `titleEn`: localized titles
- `descHi` / `descEn`: descriptions
- `statusHi` / `statusEn`: status tags (e.g. `Ongoing` or `Completed`)
- `statusColor`: color labels (`success`, `warning`, `info`)
- `tags`: technology tags array (e.g. `["Flutter", "Dart", "AI Tools"]`)
- `timelineHi` / `timelineEn`: development duration
- `challengesHi` / `challengesEn`: core roadblocks solved
- `learningsHi` / `learningsEn`: key lessons learned
- `link`: live URL link (or `""` if not available)

# 📖 গল্পের পাতা — Bengali Book Website

একটি সম্পূর্ণ static Bengali story-reading website যা GitHub Pages-এ সরাসরি চালানো যাবে।

## Features
- 📕 Book-style cover
- 📄 Smoother realistic page-turn animation with depth/shadows
- 📱 Mobile responsive
- 👆 Mobile swipe + mouse-drag support
- 🔊 Realistic paper-sliding sound using Web Audio (no audio file needed)
- ⌨️ Left/Right keyboard navigation
- ☰ Table of contents
- 📊 Reading progress indicator
- 🌙 Warm paper + cinematic dark background
- ✍ Bengali typography
- 🚀 No backend required

## GitHub Pages-এ চালানোর নিয়ম

1. এই ZIP extract করুন।
2. GitHub-এ একটি নতুন repository তৈরি করুন।
3. `index.html`, `style.css`, `script.js`, `README.md` upload করুন।
4. Repository → **Settings** → **Pages** এ যান।
5. **Deploy from a branch** নির্বাচন করুন।
6. Branch হিসেবে `main` এবং folder হিসেবে `/ (root)` নির্বাচন করুন।
7. Save করুন।
8. কয়েক মিনিট পরে আপনার GitHub Pages URL-এ website দেখা যাবে।

## নিজের গল্প বসাতে
`index.html` খুলে:
- `<title>` পরিবর্তন করুন
- cover-এর title/author পরিবর্তন করুন
- প্রতিটি `.page-content`-এর বাংলা লেখা নিজের গল্প দিয়ে replace করুন
- নতুন page যোগ করলে `script.js`-এর `total` সংখ্যা এবং সূচিপত্র update করুন।

## License
Personal/creative use.

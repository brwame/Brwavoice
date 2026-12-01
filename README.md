# سایتی دۆبلاژی کوردی (سۆرانی)

## دامەزراندن لە Netlify
1. ئەم پۆشەیە بخە GitHub، یان بە Netlify CLI: `npm i -g netlify-cli` ← `netlify deploy --prod`
2. لە Site settings ← Environment variables ئەمانە دابنێ:
   - `ELEVENLABS_API_KEY` (پێویستە)
   - `ANTHROPIC_API_KEY` (بۆ شیکردنەوەی خۆکاری ڕەگەز/تەمەن/هەست)
   - `APP_PASSWORD` (زۆر پێویست: ڕێگری دەکات لە بەکارهێنانی کلیلەکانت لەلایەن خەڵکی تر)
   - ئارەزوومەندانە: `ELEVENLABS_MODEL` (بنەڕەت `eleven_v3`)، `ELEVENLABS_LANG` (بنەڕەت `ckb`، یان `none`)، `ANTHROPIC_MODEL`
3. دوای دانانی ڤاریەبڵەکان، دووبارە Deploy بکە.

## تێبینی
- دەنگەکان دەبێت لە ئەکاونتی ElevenLabs ـەکەتدا (My Voices) هەبن. لە Voice Library چەند دەنگێکی پیاو/ژن/منداڵ/پیر زیاد بکە.
- بۆ SRT دەتوانیت ناوی قسەکەر بنووسیت: `[ئاراس-کوڕ-گەنج] تێکستەکە`
- ئەگەر شیکردنەوە 504 دا، لە Netlify کاتی Functions بۆ 26 چرکە زیاد بکە.

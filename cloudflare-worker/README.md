# Telegram proksi (Cloudflare Worker)

Sayt GitHub Pages'da turadi, shuning uchun bot token'ni brauzerga qo'yib bo'lmaydi. Forma arizani shu Worker'ga yuboradi, Worker esa uni Telegram guruhiga jo'natadi. Token va chat ID faqat Cloudflare secret'larida saqlanadi.

## 3 daqiqada deploy

1. Telegram'da @BotFather → `/newbot` → token oling. Botni savdo bo'limi guruhiga qo'shing.
2. Guruh ID'sini bilish: guruhga biror xabar yozing, so'ng brauzerda `https://api.telegram.org/bot<TOKEN>/getUpdates` ni oching va `"chat":{"id":-100...}` qiymatini oling.
3. Terminalda shu papkada:

```bash
cd cloudflare-worker
npx wrangler login
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler deploy
```

4. Deploy chiqargan manzilni (`https://anis-telegram-proxy.<akkaunt>.workers.dev`) `data/site-config.js` dagi `TELEGRAM_PROXY_URL` ga yozing va saytni push qiling.

## Sozlamalar

- `ALLOWED_ORIGIN` (`wrangler.toml`) — ariza qabul qilinadigan domenlar. O'z domeningiz bo'lsa, qo'shib qayta deploy qiling.
- Worker tekshiradi: faqat `POST`, faqat ruxsat etilgan domen, JSON ≤ 4 KB, ism 2–80 belgi, telefon `+998` va 12 raqam. Honeypot (`company_website`) to'ldirilgan bo'lsa, ariza jim tashlab yuboriladi.
- Spamdan qo'shimcha himoya uchun Cloudflare panelida shu Worker'ga **Rate limiting** qoidasi qo'yish tavsiya etiladi (masalan, bitta IP'dan daqiqasiga 5 ta so'rov).

## Tekshirish

```bash
curl -i -X POST https://anis-telegram-proxy.<akkaunt>.workers.dev \
  -H "Origin: https://sanjarbekadirov.github.io" -H "Content-Type: application/json" \
  -d '{"name":"Test","phone":"+998 (90) 123-45-67","region":"Sirdaryo","type":"diler","sku_label":"Birinchi nav, 3 kg"}'
```

Javob `{"ok":true}` bo'lsa, guruhga xabar tushgan bo'ladi.

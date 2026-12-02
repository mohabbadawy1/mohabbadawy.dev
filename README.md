# mohabbadawy.dev

Mohab Badawy's personal site: four AI agents build the page live, a robot companion gives the tour and answers questions, and the contact form runs as a workflow.

- `public/index.html` is the CV site at `/` (one hand-built page, photo inlined). The page uses the same world as /hire (four AI agents build the page), turned down for recruiters: each section is built once as it scrolls into view, then the agents rest in a dock with a skip/replay button.
- `public/cv.pdf` is the downloadable one-page CV and `public/cv-preview.webp` its preview image. Replace both together when the CV changes.
- `public/hire.html` is the freelance site at `/hire` (the AI-agent "site builds itself" page).
- `app/api/ask` is the chat agent. It calls the Claude API with the facts in `lib/facts.ts`.
- `app/api/contact` is the contact form. It sends the message to your inbox through Resend.

If a key is missing, the site still works: chat falls back to built-in answers and the contact form falls back to opening the visitor's mail app.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the keys
npm run dev                   # http://localhost:3000
```

## Go live

### 1. Put it on GitHub
Create a new repo (for example `mohabbadawy1/mohabbadawy.dev`) and push this folder to it.

### 2. Deploy on Vercel
1. vercel.com → **Add New… → Project** → import the repo. Vercel detects Next.js on its own.
2. Before deploying, open **Environment Variables** and add the keys from `.env.example` (steps 4 and 5 below show where to get them).
3. Click **Deploy**.

### 3. Connect mohabbadawy.dev
1. In the Vercel project: **Settings → Domains** → add `mohabbadawy.dev` and `www.mohabbadawy.dev`.
2. Vercel shows the DNS records it needs. In Namecheap: **Domain List → mohabbadawy.dev → Manage → Advanced DNS**.
3. Delete Namecheap's default parking records, then add exactly the records Vercel shows (usually an `A` record for `@` and a `CNAME` for `www`).
4. Wait for Vercel to show the domain as valid. HTTPS is set up automatically (`.dev` requires it).

### 4. Claude API key (chat agent)
console.anthropic.com → **API Keys** → create a key → set it as `ANTHROPIC_API_KEY`.
Set a monthly spend limit in the console. The route already caps each visitor at 20 questions per 10 minutes and 300 tokens per answer.

### 5. Resend (contact form)
1. resend.com → **Domains → Add domain** → `mohabbadawy.dev`.
2. Add the DNS records Resend shows in Namecheap's Advanced DNS, then click **Verify**.
3. **API Keys** → create a key → set it as `RESEND_API_KEY`.
4. Set `CONTACT_FROM` to `mohabbadawy.dev <hello@mohabbadawy.dev>` and `CONTACT_TO` to the inbox you want messages in.

After changing environment variables, redeploy from the Vercel dashboard so they take effect.

## Editing the site
Everything visual lives in `public/index.html` (CV) and `public/hire.html` (freelance). If you change facts about yourself, update both the `FACTS` text in that file (used for offline answers) and `lib/facts.ts` (used by the live chat agent).

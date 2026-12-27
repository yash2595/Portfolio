# Yash Mishra — Portfolio

AI + Full-Stack Developer. Built and led [MyLAT](https://mylatindia.com/) (1,000+ users)
and the [E2V Workforce HRMS](https://hrms.e2vllp.com/); building Saarthi, a Hinglish
voice-first AI companion.

- LinkedIn: https://www.linkedin.com/in/yash-mishra-dev
- GitHub: https://github.com/yash2595

## Run locally

```bash
npm install
npm run dev
```

## Build / deploy

Static export (`output: "export"`), so it deploys anywhere static:

```bash
npm run build   # outputs ./out
```

GitHub Pages deploys automatically via `.github/workflows/pages.yml` on push to `main`.
On Vercel, import the repo and set the root directory to `portfolio_app`.

All site content lives in `lib/data.ts`.

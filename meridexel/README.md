# Meridexel
## Run locally (Node 20+)
    npm install
    cp .env.example .env.local   # set ADMIN_PASSWORD
    npm run dev                  # http://localhost:3000
## Deploy
Push to GitHub, import the repo at vercel.com/new, add the three variables from .env.example, deploy, then add meridexel.com under Domains.
## Publishing
Vercel's filesystem is read-only: publish at localhost:3000/admin, then commit and push content/articles.json. For live publishing, replace the read/write in lib/posts.ts and app/api/publish with Supabase or Firebase.
## Before applying for ads
Lengthen the sample articles with original detail, fact-check them, set a real contact email, add public/ads.txt from your network, add a consent banner if you serve EEA/UK visitors.

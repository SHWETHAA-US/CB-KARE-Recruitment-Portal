# Database, applicants and GitHub: step by step

## A. Connect the database (once)
1. Open `backend/.env`. Paste your MongoDB link after `MONGO_URI=` and your secret after `JWT_SECRET=`.
   Put the database name before the `?`, for example `...mongodb.net/cb-recruitment?retryWrites=true&w=majority`
2. In MongoDB Atlas: Network Access, Add IP Address, Allow Access from Anywhere.
3. Double-click `START.bat`. The backend terminal must say `MongoDB Connected` and `Server running on port 5000`.

## B. How applicant data is stored and shown
- The form sends each application to `POST /api/applications/submit`. The backend saves it in your MongoDB database, in the `applications` collection.
- The Admin page asks the backend for `GET /api/applications` using your login token. It lists everyone, grouped by team, with full details and Pending / Shortlisted / Rejected buttons.
- Check it: submit a test form, click Admin in the top bar, log in (admin@cbkare.in and the ADMIN_PASSWORD from `.env`), and the applicant appears. In Atlas you can also see it under Browse Collections.

## C. Upload to GitHub
`.env` is ignored by git, so your secrets are never uploaded.
```
git init
git add .
git commit -m "Complete recruitment portal"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
git push -u origin main
```
After pushing, check on github.com that there is no `backend/.env` file.
To update an existing repo instead: copy these files over your cloned copy, then run `git add .`, `git commit -m "Final design"` and `git push`.

## D. Go live (free)
1. Backend on Render: New Web Service, your repo, Root Directory `backend`, Build `npm install`, Start `node server.js`, Free. Add env vars MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD. Copy the URL.
2. Frontend on Vercel: New Project, your repo, Root Directory `frontend`, add env var `VITE_API_URL` = the Render URL (no slash at the end).
3. Test the Vercel link: submit a form, log in through Admin, and confirm it appears.

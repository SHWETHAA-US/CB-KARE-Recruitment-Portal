# CB KARE Recruitment Portal

## You only do 2 things
1. Open `backend/.env` and paste your MongoDB link after `MONGO_URI=` and your JWT secret after `JWT_SECRET=`. Save.
2. Double-click `START.bat` (Windows).
   Or, in a VS Code terminal in this folder: `npm run setup` once, then `npm start`.

The website opens at http://localhost:5173

## Admin portal
Click **Admin** in the top bar (or go to http://localhost:5173/#admin).
- Email: admin@cbkare.in
- Password: in `backend/.env` (ADMIN_PASSWORD)

The admin account is created automatically the first time the server starts.
In the portal you can see applicants grouped by team, search, open full details,
and mark each one Pending, Shortlisted or Rejected.

## What's inside
- `frontend/` React + Vite site: animated hero, domains, process timeline, application form, admin portal
- `backend/` Node.js + Express + MongoDB API with admin login (JWT)

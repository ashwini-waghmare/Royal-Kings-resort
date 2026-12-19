# Royal Kings Resort API

Node and Express API for authentication, room listings, bookings, dining, gallery and contact enquiries.

## Run locally

```powershell
npm.cmd install
Copy-Item .env.example .env
npm.cmd run dev
```

The API listens at `http://localhost:5000` by default. Update `JWT_SECRET` in `.env` before using the API outside local development.

Data is stored in `data/store.json`, which is ignored by Git.

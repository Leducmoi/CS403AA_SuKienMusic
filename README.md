# Web Sự kiện — Registration (Express + MongoDB)

Quick local setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI` if needed.

2. Install dependencies:

```bash
npm install
```

3. Run the server:

```bash
npm run dev    # requires nodemon (installed as devDependency)
# or
npm start
```

4. Open http://localhost:3121 to see the registration page. Admin is at http://localhost:3121/admin

Notes
- The app uses MongoDB. The provided `.env.example` includes the URI you supplied.
- Admin page is unprotected by design per your request.

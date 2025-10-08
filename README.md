# Node Express Bookshop Assignment

This project implements the required tasks for the assignment. Each task is exposed via its own route file in `routes/` and client scripts for tasks 10–13 live in `client/`.

How to run

1. Install dependencies:

```powershell
npm install
```

2. Start the server:

```powershell
node server.js
```

3. Use the client scripts (optional):

```powershell
node client/task10.js
node client/task11.js <isbn>
node client/task12.js <author>
node client/task13.js <title>
```

Files

- `server.js` — app entry and route loader
- `data.json` — sample books and users data
- `utils.js` — helpers to read/write data
- `auth.js` — simple JWT helpers and auth middleware
- `routes/task1.js` — Task 1: GET /books
- `routes/task2.js` — Task 2: GET /books/isbn/:isbn
- `routes/task3.js` — Task 3: GET /books/author/:author
- `routes/task4.js` — Task 4: GET /books/title/:title
- `routes/task5.js` — Task 5: GET /books/:isbn/reviews
- `routes/task6_7.js` — Task 6: POST /register, Task 7: POST /login
- `routes/task8_9.js` — Task 8: PUT /books/:isbn/review, Task 9: DELETE /books/:isbn/review
- `client/task10.js` — Task 10
- `client/task11.js` — Task 11
- `client/task12.js` — Task 12
- `client/task13.js` — Task 13

Notes

- JWT secret defaults to `devsecret`. Set `JWT_SECRET` env var for production.
- The server reads/writes `data.json` synchronously for simplicity. For larger apps use a DB.

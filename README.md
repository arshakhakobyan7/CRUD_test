# CRUD_test

A simple CRUD app for users, built to learn Node.js.

- **Backend:** Node.js + Express
- **Database:** PostgreSQL + Prisma
- **Frontend:** plain HTML, CSS and JavaScript (served by Express)

## Requirements

- [Node.js](https://nodejs.org/) 20 or newer
- [PostgreSQL](https://www.postgresql.org/) running locally

## How to run

1. Clone the repo and install packages:

   ```bash
   git clone https://github.com/arshakhakobyan7/CRUD_test.git
   cd CRUD_test
   npm install
   ```

2. Create a `.env` file by copying `.env.example`, then put your PostgreSQL user and password in `DATABASE_URL`:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/mydb"
   PORT=3000
   ```

3. Create the database table:

   ```bash
   npx prisma migrate dev
   ```

4. Start the server:

   ```bash
   npm run dev
   ```

5. Open **http://localhost:3000** in your browser.

## API

| Method | URL          | What it does        |
|--------|--------------|---------------------|
| POST   | `/users`     | Create a user       |
| GET    | `/users`     | Get all users       |
| GET    | `/users/:id` | Get one user by id  |
| PUT    | `/users/:id` | Update email / name |
| DELETE | `/users/:id` | Delete a user       |

Example body for `POST /users`:

```json
{ "email": "user@mail.com", "name": "User", "password": "123456" }
```

## Project structure

```
prisma/schema.prisma              database model (User)
src/index.js                      Express server
src/router/user.router.js         routes (URL + method → controller)
src/controller/user.controller.js reads request, sends response
src/service/user.service.js       works with the database (Prisma)
public/                           frontend (index.html, style.css, app.js)
```

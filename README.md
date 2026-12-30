# Cart Challenge API

This project is the backend for my [shopping cart app]. It was the bonus part of the challenge: the cart is saved in PostgreSQL, so it is still there after a page refresh. It successfully connects frontend client data to the backend database trough this server.

## Endpoints

| Method | Address | What it does | Success |
|---|---|---|---|
| GET | `/cart-items` | Returns the saved items | 200 |
| POST | `/cart-items` | Adds an item (`name` and `price`) | 201 |
| DELETE | `/cart-items` | Clears the cart | 204 |

A POST with a missing name or a price that is not a positive whole number returns 400.

## Built with

Node.js, Express, PostgreSQL, Prisma 7, Zod, CORS and nodemon.

## Running the project

You need Node.js and PostgreSQL installed.

```bash
git clone https://github.com/SimbaMandi/cart-challenge-api.git
cd cart-challenge-api
npm install
```

1. Create a database called `cart_challenge_db`.
2. Create a `.env` file in the main folder, using your own database password:

```text
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/cart_challenge_db"
```

3. Create the table, build the Prisma client and start the server:

```bash
npx prisma migrate dev
npx prisma generate
npm run dev
```

The API runs on `http://localhost:3000`. Sample requests are in `test.rest`, which works with the REST Client extension. The DELETE request really does empty the cart.

## Problems I had

| Problem | What I learnt |
|---|---|
| Prisma 8 had come out since my class | Install version 7 so it matches the course setup |
| Error P1013 on the first migration | The database address must start with `postgresql://` |
| `npm run dev` said the script was missing | Save `package.json` before running it |
| I added frontend files to this folder by mistake | Check the folder name and terminal path first |
| pgAdmin still showed the old table name | Refresh pgAdmin after a migration |

## Limitations

- There is no login, so anyone who can reach the API can change the cart. I am practicing and run it locally only.
- CORS only limits browsers. It does not replace authentication.
- Prices are accepted from the client. The backend reflects what is added in the cart and what is cleared.

`SimbaMandi`

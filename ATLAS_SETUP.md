# MongoDB Atlas setup

The app reads its data from MongoDB. Follow these steps once to create a free
cloud database, then seed it with the sample data.

## 1. Create a free cluster

1. Sign up / log in at <https://www.mongodb.com/cloud/atlas>.
2. **Build a Database** → choose the **M0 Free** tier → pick a cloud provider and
   region near you → **Create**.

## 2. Create a database user

1. In **Security → Database Access** → **Add New Database User**.
2. Authentication: **Password**. Set a username (e.g. `aarambh_app`) and a strong
   password. Save the password — you'll need it for the connection string.
3. Built-in role: **Read and write to any database** (or scope it to the
   `aarambh` database). **Add User**.

## 3. Allow network access

1. In **Security → Network Access** → **Add IP Address**.
2. For local development you can use **Allow Access from Anywhere**
   (`0.0.0.0/0`). For anything shared, restrict to specific IPs instead.

## 4. Get the connection string

1. **Database → Connect → Drivers**. Driver: **Node.js**.
2. Copy the SRV string. It looks like:
   `mongodb+srv://aarambh_app:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=aarambh`
3. Replace `<password>` with the user password from step 2.

## 5. Configure the app

```bash
cp .env.example .env
# edit .env and paste your connection string into MONGODB_URI
```

`.env` is gitignored — never commit your real connection string.

## 6. Seed the database

```bash
bun install        # if you haven't already
bun run seed       # creates the collections and loads the sample data
```

The `aarambh` database and its collections (`vendors`, `purchaseOrders`,
`invoices`, `paymentLedger`, `complianceChecks`) are created automatically on
the first write — there's no separate "create database" step in Atlas.

## 7. Run the app

```bash
bun run dev
```

The Dashboard, Admin, Finance, and Compliance pages now read live from MongoDB.
Re-running `bun run seed` resets them to the sample data.

---

## Production note (Cloudflare Workers)

This project's production build targets Cloudflare Workers, where the native
MongoDB driver cannot open raw TCP connections. All database code is isolated in
`src/server/` so it runs fine in the Node dev server, but a Workers deployment
would need a different access path (for example, a separate Node/container API in
front of MongoDB, or MongoDB's Workers-compatible connectivity). This does not
affect local development.

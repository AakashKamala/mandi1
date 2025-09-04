# Mandi Bank Form v2 (MERN + Dark shadcn-style UI)

## What changed
- Added **suppliers** (Form A JSON) & **accounts** (Source Data JSON) collections.
- Supplier dropdown auto-fills **amount** and **code** (initials).
- Account dropdown auto-fills **holder**, **branch**, **mobile**, and **source**.
- **SR** auto-increments (4 digits, padded) client & server side.
- Kept CSV export and PDF print for entries.

## Run
1) Start MongoDB (update `server/.env` from `.env.example` if needed).
2) In `server/`:
   ```bash
   npm i
   npm run dev
   ```
3) In `client/`:
   ```bash
   npm i
   npm run dev
   ```
4) Open http://localhost:5173

## Seed data (JSON via API)
- POST some suppliers:
  ```bash
  curl -X POST http://localhost:4000/api/suppliers -H "Content-Type: application/json" -d '{"srNo":1,"name":"AB SALIM RATHER","amount":100000}'
  curl -X POST http://localhost:4000/api/suppliers -H "Content-Type: application/json" -d '{"srNo":2,"name":"GALAXY FRUIT CO","amount":50000}'
  ```
- POST some accounts:
  ```bash
  curl -X POST http://localhost:4000/api/accounts -H "Content-Type: application/json" -d '{"accountNo":"57210200000464","branch":"BHADWASIYA","holder":"JAWARILAL SONARAM GEHLOT","mobile":"9829554702"}'
  ```

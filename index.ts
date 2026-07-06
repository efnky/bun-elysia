import { Elysia } from "elysia";

const port = Number(process.env.PORT ?? 3000);

new Elysia()
  .get("/", () => `bun-elysia (Elysia on Bun) — port ${port}`)
  .listen(port);

console.log(`bun-elysia listening on ${port}`);

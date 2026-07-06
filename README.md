# bun-elysia 🔴

Bölüm 2 — Framework. **Dockerfile YOK.**

Elysia (Bun-native web framework) + `package.json` + `bun.lock`. komuta framework ayrımı yapmaz;
package.json olduğundan **Node misdetect**; "elysia" dep'i framework eşleşmesinde yok → Node;
bun lockfile desteklenmez → **DZNODE002**. Doğrula.

- Dil/Framework: Bun / Elysia — komuta "Node" sanacak
- Bağımlılık: elysia; lockfile: bun.lock
- Mimari: Monolit · Build: Dockerfile yok · Port: 3000 (PORT env, Elysia .listen)

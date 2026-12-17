import { defineConfig } from "vitest/config";

// Os testes E2E usam o banco local. O `next start` roda em modo produção e
// não lê o .env.development sozinho, então as variáveis são carregadas aqui
// e herdadas pelo servidor e pelos testes.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["./tests/global-setup.js"],
    testTimeout: 10_000,
  },
});

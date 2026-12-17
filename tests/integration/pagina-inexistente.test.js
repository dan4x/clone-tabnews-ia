import { describe, expect, inject, test } from "vitest";

describe("GET /pagina-que-nao-existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${inject("urlBase")}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});

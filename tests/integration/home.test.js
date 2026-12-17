import { describe, expect, inject, test } from "vitest";

describe("GET /", () => {
  test("retorna 200 e exibe a página Em Construção", async () => {
    const resposta = await fetch(`${inject("urlBase")}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    // Confere o título da página, e não só o texto em qualquer lugar:
    // o <title> do layout também contém "Em Construção".
    expect(html).toContain("<h1>Em Construção</h1>");
  });
});

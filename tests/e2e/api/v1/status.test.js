import { describe, expect, inject, test } from "vitest";
import database from "../../../../infra/database.js";

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const antes = Date.now();
    const resposta = await fetch(`${inject("urlBase")}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(atualizadoEm.toISOString());
    expect(atualizadoEm.getTime()).toBeGreaterThanOrEqual(antes - 1000);
    expect(atualizadoEm.getTime()).toBeLessThanOrEqual(Date.now());

    // Compara com o que o próprio banco informa, consultado direto pelo teste.
    const versao = await database.query("SHOW server_version;");
    const maximoDeConexoes = await database.query("SHOW max_connections;");

    expect(corpo.dependencies.database).toEqual({
      version: versao.rows[0].server_version,
      max_connections: Number(maximoDeConexoes.rows[0].max_connections),
      // Só a conexão da própria consulta de contagem estava aberta.
      opened_connections: 1,
    });
  });
});

describe("GET /api/v1/status (sem asserções)", () => {
  test("responde sem conferir nada", async () => {
    await fetch(`${inject("urlBase")}/api/v1/status`);
  });
});

import database from "@/infra/database";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  // As consultas rodam em sequência: em paralelo, cada uma abriria a sua
  // própria conexão e a contagem de conexões abertas ficaria imprevisível.
  const versao = await database.query("SHOW server_version;");
  const maximoDeConexoes = await database.query("SHOW max_connections;");
  // Usa current_database() porque, com a DATABASE_URL, o nome do banco não
  // está em nenhuma variável de ambiente.
  const conexoesAbertas = await database.query(
    "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = current_database();",
  );

  return Response.json({
    updated_at: atualizadoEm,
    dependencies: {
      database: {
        version: versao.rows[0].server_version,
        max_connections: Number(maximoDeConexoes.rows[0].max_connections),
        opened_connections: conexoesAbertas.rows[0].total,
      },
    },
  });
}

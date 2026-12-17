import { Client } from "pg";

// Abre uma conexão por consulta e a fecha em seguida, para não deixar
// conexões penduradas no banco.
async function query(consulta) {
  const cliente = new Client(obterConfiguracao());

  await cliente.connect();
  try {
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

// Em ambientes como o Preview da Vercel, o banco (Neon) vem inteiro na
// DATABASE_URL e exige SSL, com o certificado verificado. Se a própria URL
// trouxer um `sslmode`, ele prevalece sobre o `ssl: true` abaixo. Sem a
// DATABASE_URL, usa as credenciais separadas do banco local, sem SSL.
function obterConfiguracao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

const database = { query };

export default database;

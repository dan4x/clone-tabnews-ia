import { spawn } from "node:child_process";
import { once } from "node:events";
import database from "../infra/database.js";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

// Espera o banco aceitar conexões, sobe o build de produção (gerado por
// `next build`) antes dos testes e o desliga ao final, mesmo que algum
// teste falhe.
export default async function setup({ provide }) {
  await aguardarBanco();

  if (await servidorResponde()) {
    throw new Error(
      `A porta ${PORTA} já está em uso. Encerre o processo que a ocupa antes de rodar os testes.`,
    );
  }

  const servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "ignore",
    detached: true,
  });

  try {
    await aguardarServidor();
  } catch (erro) {
    await desligar(servidor);
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return () => desligar(servidor);
}

async function servidorResponde() {
  try {
    await fetch(URL_BASE);
    return true;
  } catch {
    return false;
  }
}

async function aguardarServidor(tentativas = 60) {
  for (let i = 0; i < tentativas; i++) {
    if (await servidorResponde()) return;
    await esperar(500);
  }
  throw new Error(`O servidor não respondeu em ${URL_BASE}`);
}

async function aguardarBanco(tentativas = 60) {
  for (let i = 0; i < tentativas; i++) {
    try {
      await database.query("SELECT 1;");
      return;
    } catch {
      await esperar(500);
    }
  }
  throw new Error(
    "O banco de dados não respondeu. Ele está no ar? Rode `npm run services:up`.",
  );
}

async function desligar(servidor) {
  if (servidor.exitCode === null && servidor.signalCode === null) {
    const saida = once(servidor, "exit");
    // Envia o sinal para o grupo de processos inteiro (npx + next start).
    matarGrupo(servidor, "SIGTERM");
    const encerrou = await Promise.race([
      saida.then(() => true),
      esperar(5000).then(() => false),
    ]);
    if (!encerrou) {
      matarGrupo(servidor, "SIGKILL");
      await saida;
    }
  }

  if (await servidorResponde()) {
    throw new Error(`O servidor em ${URL_BASE} continua no ar após os testes.`);
  }
}

function matarGrupo(servidor, sinal) {
  try {
    process.kill(-servidor.pid, sinal);
  } catch {
    // O processo já terminou.
  }
}

function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega o react-confetti em um chunk separado, fora do bundle inicial.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [tamanho, setTamanho] = useState(null);
  const [concluido, setConcluido] = useState(false);

  useEffect(() => {
    if (concluido) return;

    function atualizarTamanho() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, [concluido]);

  // Depois que a animação termina, remove o canvas e o listener de resize.
  if (!tamanho || concluido) return null;

  return (
    <ReactConfetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={() => setConcluido(true)}
    />
  );
}

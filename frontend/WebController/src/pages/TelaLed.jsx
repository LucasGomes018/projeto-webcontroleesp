import React, { useState, useEffect } from "react";
import { enderecoServidor } from "../../utils";

export default function TelaLed() {
  const [statusLed, setStatusLed] = useState("Desconhecido");

  const buscarStatus = async () => {
    try {
      const resposta = await fetch(`${enderecoServidor}/api/status`);
      const dados = await resposta.json();
      setStatusLed(dados.status);
    } catch (error) {
      console.log("Erro ao buscar status:", error);
    }
  };

  const enviarComando = async (comando) => {
    try {
      const resposta = await fetch(`${enderecoServidor}/api/comando`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comando }),
      });
      const dados = await resposta.json();
      console.log(dados.message);
      buscarStatus();
    } catch (error) {
      console.log("Erro ao enviar comando:", error);
    }
  };

  useEffect(() => {
    buscarStatus();
    const intervalo = setInterval(buscarStatus, 5000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-[60vh] px-2 w-full">
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-4 text-slate-800">
          𝙲𝚘𝚗𝚝𝚛𝚘𝚕𝚎 𝚍𝚘 𝙻𝙴𝙳
        </h1>
        <div className="text-base sm:text-lg p-3 sm:p-4 rounded-2xl font-bold text-gray-700 mb-2 text-center bg-gradient-to-t from-indigo-100 to-fuchsia-100">
          <h3>𝚂𝚝𝚊𝚝𝚞𝚜: {statusLed}</h3>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            className="cursor-pointer flex-1 px-3 py-2 sm:py-1 bg-indigo-400 border-indigo-500 hover:bg-indigo-600 hover:border-indigo-700 hover:scale-105 duration-500 text-white rounded-lg shadow-md border-3"
            onClick={() => enviarComando("LIGADO")}
          >
            Ligar
          </button>
          <button
            className="cursor-pointer flex-1 px-3 py-2 sm:py-1 bg-rose-400 border-rose-500 hover:bg-rose-600 hover:border-rose-700 hover:scale-105 duration-500 text-white rounded-lg shadow-md border-3"
            onClick={() => enviarComando("DESLIGADO")}
          >
            Desligar
          </button>
        </div>
        <a
          href="https://wokwi.com/projects/438623441838171137"
          target="blank"
          className="bg-indigo-400 border-2 border-indigo-500 hover:bg-indigo-600 hover:border-indigo-700 duration-300 text-white rounded-lg shadow-md px-3 py-1 text-center mt-2"
        >
          Controle do Led
        </a>
      </div>
    </div>
  );
}
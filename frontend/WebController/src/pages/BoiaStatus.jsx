import { useState, useEffect } from "react";
import { enderecoServidor } from "../../utils";

export default function BoiaStatus() {
  const [statusBoia, setStatusBoia] = useState("");

  const buscarStatus = async () => {
    try {
      const resposta = await fetch(`${enderecoServidor}/api/statusBoia`);
      const dados = await resposta.json();
      setStatusBoia(dados.statusBoia);
    } catch (error) {
      console.log("Erro ao buscar dados", error);
    }
  };

  useEffect(() => {
    buscarStatus();
    const intervalo = setInterval(buscarStatus, 5000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-2 w-full">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-6 tracking-wide text-[#8470FF] drop-shadow-lg text-center">
        Nível de água
      </h1>
      <div className="flex justify-center w-full">
        <div className="relative w-40 sm:w-48 md:w-50 h-56 sm:h-64 md:h-72 rounded-3xl shadow-2xl bg-gradient-to-b from-gray-100 to-gray-300 border-4 border-[#8470FF] overflow-hidden flex items-end">
          <div
            className={`absolute left-0 bottom-0 w-full transition-all duration-700 ease-in-out ${
              statusBoia === "ALTO"
                ? "h-full bg-[#8470FF]"
                : "h-1/2 bg-indigo-400"
            } rounded-b-3xl shadow-inner`}
          ></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              className="mb-2 opacity-80"
            >
              <ellipse
                cx="30"
                cy="30"
                rx="25"
                ry="15"
                fill={statusBoia === "ALTO" ? "#8470FF" : "#818cf8"}
                opacity="0.3"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-2">
        <span className="text-base sm:text-lg font-semibold text-gray-700">Status:</span>
        {statusBoia === "ALTO" ? (
          <span className="text-lg sm:text-2xl font-bold text-red-600 animate-pulse drop-shadow">
            ALTO
          </span>
        ) : (
          <span className="text-lg sm:text-2xl font-bold text-[#8470FF] drop-shadow">
            BAIXO
          </span>
        )}
      </div>
      <a
        href="https://wokwi.com/projects/439347327360772097"
        target="blank"
        className="bg-indigo-400 border-2 border-indigo-500 hover:bg-indigo-600 hover:border-indigo-700 duration-300 text-white rounded-lg shadow-md px-3 py-1 text-center mt-6"
      >
        Status Boia
      </a>
    </div>
  );
}
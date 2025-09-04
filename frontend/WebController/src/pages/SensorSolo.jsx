import { useState, useEffect } from "react";
import { enderecoServidor } from "../../utils";
import { GiGroundSprout } from "react-icons/gi";

export default function SensorSolo() {
  const [sensorUmidade, setSensorUmidade] = useState("--");
  const [condicaoSolo, setCondicaoSolo] = useState("--");

  const buscarStatus = async () => {
    try {
      const resposta = await fetch(`${enderecoServidor}/api/statusSenUmid`);
      const dados = await resposta.json();
      setCondicaoSolo(dados.condicaoSolo || "--");
      setSensorUmidade(dados.sensorUmidade || "--");
    } catch (error) {
      setCondicaoSolo("--");
      setSensorUmidade("--");
      console.log("Erro ao buscar dados", error);
    }
  };

  useEffect(() => {
    buscarStatus();
    const intervalo = setInterval(buscarStatus, 1000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-2 w-full">
      <h1 className="text-2xl sm:text-3xl font-extrabold mb-8 tracking-wide text-[#8470FF] drop-shadow-lg text-center">
        Sensor Solo
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl justify-center items-stretch">
        {/* Cartão Umidade */}
        <div className="bg-gradient-to-br from-sky-100 to-sky-300 rounded-2xl shadow-xl p-4 sm:p-8 flex flex-col items-center w-full">
          <svg width="48" height="48" fill="none" viewBox="0 0 24 24">
            <path
              d="M12 2C12 2 5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13z"
              stroke="#0ea5e9"
              strokeWidth="2"
            />
            <ellipse
              cx="12"
              cy="17"
              rx="4"
              ry="3"
              fill="#0ea5e9"
              opacity="0.3"
            />
          </svg>
          <span className="text-3xl sm:text-3xl md:text-5xl font-bold text-sky-500 mt-4 mb-2 drop-shadow">
            {sensorUmidade}
            <span className="text-xl sm:text-2xl align-super">%</span>
          </span>
          <span className="text-base sm:text-lg text-sky-700 font-semibold">Umidade</span>
        </div>
        {/* Cartão condição do solo */}
        <div className="bg-gradient-to-br from-orange-100 to-orange-300 rounded-2xl shadow-xl p-4 sm:p-8 flex flex-col items-center w-full">
          <GiGroundSprout className="w-10 sm:w-12 h-10 sm:h-12 text-orange-500" />
          <span className="text-2xl sm:text-3xl md:text-5xl font-bold text-orange-500 mt-4 mb-2 drop-shadow">
            {condicaoSolo}
          </span>
          <span className="text-base sm:text-lg text-orange-700 font-semibold">
            Condição do Solo
          </span>
        </div>
      </div>
      <a href="https://wokwi.com/projects/440002391102979073" target="blank" className=" bg-indigo-400 border-2 border-indigo-500 hover:bg-indigo-600 hover:border-indigo-700 duration-300 text-white rounded-lg shadow-md px-3 py-1 text-center mt-6">
        Sensor Solo
      </a>
    </div>
  );
}
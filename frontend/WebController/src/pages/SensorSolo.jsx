import { useState, useEffect } from "react";
import { enderecoServidor } from "../../utils";
import { MdNightlightRound } from "react-icons/md";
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
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-3xl font-extrabold mb-8 tracking-wide text-[#8470FF] drop-shadow-lg">
        Sensor Solo
      </h1>
      <div className="flex gap-8">
        {/* Cartão Umidade */}
        <div className="bg-gradient-to-br from-sky-100 to-sky-300 rounded-2xl shadow-xl p-8 flex flex-col items-center w-64">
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
          <span className="text-5xl font-bold text-sky-500 mt-4 mb-2 drop-shadow">
            {sensorUmidade}
            <span className="text-2xl align-super">%</span>
          </span>
          <span className="text-lg text-sky-700 font-semibold">Umidade</span>
        </div>
        {/* Cartão condição do solo */}
        <div className="bg-gradient-to-br from-orange-100 to-orange-300 rounded-2xl shadow-xl p-8 flex flex-col items-center w-64">
          <GiGroundSprout className="w-12 h-12 text-orange-500" />
          <span className="text-3xl font-bold text-orange-500 mt-4 mb-2 drop-shadow">
            {condicaoSolo}
            <span className="text-2xl align-super"></span>
          </span>
          <span className="text-lg text-orange-700 font-semibold">
            Condição do Solo
          </span>
        </div>
      </div>
    </div>
  );
}

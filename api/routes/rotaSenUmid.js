import {
  onMessage,
  SENSOR_UMIDADE,
  CONDICAO_SOLO,
} from "../services/mqttClient";

let sensorUmidade = "";
let condicaoSolo = "";

onMessage(SENSOR_UMIDADE, (message) => {
  sensorUmidade = message;
});

onMessage(CONDICAO_SOLO, (message) => {
  condicaoSolo = message;
});

class rotaSenUmid {
  static lerStatus(req, res) {
    try {
        console.log(`Obtendo dados do sensor - Umidade Solo: ${sensorUmidade} %, Condição Solo: ${condicaoSolo}`);
        
      res.status(200).json({
        sensorUmidade,
        condicaoSolo,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro interno ao obter status" });
    }
  }
}

export default rotaSenUmid;

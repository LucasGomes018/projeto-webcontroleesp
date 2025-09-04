import { onMessage, TEMPERATURA, UMIDADE } from "../services/mqttClient.js";

let statusTemp = "";
let statusUmid = "";

// Corrija para registrar callbacks separados
onMessage(TEMPERATURA, (message) => {
  statusTemp = message;
});
onMessage(UMIDADE, (message) => {
  statusUmid = message;
});

class rotaTemp {
  static lerStatus(req, res) {
    try {
      res.status(200).json({
        statusTemp,
        statusUmid,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro interno ao obter status" });
    }
  }
}

export default rotaTemp;
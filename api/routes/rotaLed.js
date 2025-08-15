import {
  onMessage,
  publicar,
  TOPICO_COMANDO_LED,
  TOPICO_STATUS,
} from "../services/mqttClient.js";

let ultimoStatus = "Desconhecido";
let ultimoEstadoLed = "Desconhecido";

// Registrar a função de escuta para o tópico de status
onMessage(TOPICO_STATUS, (message) => {
  ultimoStatus = message;
  console.log(`Mensagem recebida no ${TOPICO_STATUS}: ${ultimoStatus}`);
});

onMessage(TOPICO_COMANDO_LED, (message) => {
  ultimoEstadoLed = message;
  console.log(`Mensagem recebida no ${TOPICO_COMANDO_LED}: ${ultimoEstadoLed}`);
});

class rotaled {
  static lerStatus(req, res) {
    try {
      console.log(`Status atual: ${ultimoStatus}`);
      res
        .status(200)
        .json({ status: ultimoStatus, estadoLed: ultimoEstadoLed });
    } catch (error) {
      console.error("Erro ao ler status:", error);
      res.status(500).json({ error: "Erro ao ler status" });
    }
  }

  static enviaComando(req, res) {
    const { comando } = req.body;

    try {
      // Publicar o tópico assinado
      publicar(TOPICO_STATUS, comando)
      const estadoLed = comando === "LIGADO" ? '1' : '0';
      publicar(TOPICO_COMANDO_LED, estadoLed);
      res.status(200).json({ message: `Comando ${comando} enviado com sucesso` });
    } catch (error) {
      res.status(500).json({ error: "Erro ao enviar comando" });
    }
  }
}

export default rotaled;

import mqtt from "mqtt";

//Confiurações do broker
const MQTT_BROKER_HOST = "9d19cc700cc44018b16cc529b323fc9d.s1.eu.hivemq.cloud";
const MQTT_BROKER_PORT = 8883;
const MQTT_USERNAME = "ricardodias";
const MQTT_PASSWORD = "TesteSenai1";

//topcicos mqtt
const TOPICO_STATUS = "aulaLed/19/status";
const TOPICO_COMANDO_LED = "aulaLed/19/estadoLed";
const STATUS_BOIA = "projeto/19/statusBoia";
const TEMPERATURA = "projeto/19/temperatura";
const UMIDADE = "projeto/19/umidade";
const SENSOR_UMIDADE = "projeto/19/sensorUmidade";
const CONDICAO_SOLO = "projeto/19/condicaoSolo";

let mqttClient;
let subscriptions = {};

//conexão
const mqttOptions = {
  port: MQTT_BROKER_PORT,
  username: MQTT_USERNAME,
  password: MQTT_PASSWORD,
  protocol: "mqtts",
  reconnectPeriod: 1000,
};
function conectarMqtt() {
  console.log("Tentando conectar ao broker MQTT...");
  mqttClient = mqtt.connect(`mqtts://${MQTT_BROKER_HOST}`, mqttOptions);

  mqttClient.on("connect", () => {
    console.log("Conectado com sucesso!");
    mqttClient.subscribe(TOPICO_STATUS, (err) => {
      if (!err) {
        console.log(`Inscrito no tópico: ${TOPICO_STATUS}`);
      }
    });
    mqttClient.subscribe(TOPICO_COMANDO_LED, (err) => {
      if (!err) {
        console.log(`Inscrito no tópico: ${TOPICO_COMANDO_LED}`);
      }
    });
    mqttClient.subscribe(STATUS_BOIA, (err) => {
      if (!err) {
        console.log(`Inscrito no tópico: ${STATUS_BOIA}`);
      }
    });
    mqttClient.subscribe(TEMPERATURA, (err) => {
      if (!err) {
        console.log(`Inscrito no tópico: ${TEMPERATURA}`);
      }
    });
    mqttClient.subscribe(UMIDADE, (err) => {
      if (!err) {
        console.log(`Inscrito no tópico: ${UMIDADE}`);
      }
    });
    mqttClient.subscribe(SENSOR_UMIDADE, (err) => {
      if (!err) {
        console.log(`Inscrito no tópico: ${SENSOR_UMIDADE}`);
      }
    });
    mqttClient.subscribe(CONDICAO_SOLO, (err) => {
      if (!err) {
        console.log(`Inscrito no tópico: ${CONDICAO_SOLO}`);
      }
    });
  });
  mqttClient.on("message", (topic, message) => {
    // Verificar se existe um tópico na lista de assinaturas
    if (subscriptions[topic]) {
      subscriptions[topic](message.toString());
    }
  });
  mqttClient.on("error", (error) => console.error("Erro de conexão", error));
  mqttClient.on("close", () => console.log("Conexão MQTT fechada"));
}

// Registrar função de callback para um tópico especifico
function onMessage(topic, callback) {
  subscriptions[topic] = callback;
}

function publicar(topic, message) {
  if (mqttClient && mqttClient.connected) {
    mqttClient.publish(topic, message, { retain: true });
    console.log(`Publicado no tópico ${topic}: ${message}`);
  } else {
    console.error("Erro ao publicar, cliente não está conectado");
  }
}

conectarMqtt();
export {
  onMessage,
  TOPICO_STATUS,
  TOPICO_COMANDO_LED,
  STATUS_BOIA,
  TEMPERATURA,
  UMIDADE,
  SENSOR_UMIDADE,
  CONDICAO_SOLO,
  publicar,
};

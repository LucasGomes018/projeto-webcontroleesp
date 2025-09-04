import express from "express";
import cors from "cors";
import rotaled from "./routes/rotaLed.js";
import rotaBoia from "./routes/rotaBoia.js";
import rotaTemp from "./routes/rotaTemp.js";
import rotaSenUmid from "./routes/rotaSenUmid.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json('API rodando 😎👍')
})

// Rota para leitura do status
app.get('/api/status/', rotaled.lerStatus);
app.post('/api/comando', rotaled.enviaComando);

// Rota boia
app.get('/api/statusBoia', rotaBoia.lerStatus)

// Rota temperatura e umidade
app.get('/api/statusTempUmid', rotaTemp.lerStatus)

// Rota sensor de umidade e condição do solo
app.get('/api/statusSenUmid', rotaSenUmid.lerStatus);

const porta = 3000;
app.listen(porta, () => {
    console.log(`Servidor iniciado http://localhost:${porta}`);
})
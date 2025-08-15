import express from "express";
import cors from "cors";
import rotaled from "./routes/rotaLed.js";
import rotaBoia from "./routes/rotaBoia.js";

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

const porta = 3000;
app.listen(porta, () => {
    console.log(`Servidor iniciado http://localhost:${porta}`);
})
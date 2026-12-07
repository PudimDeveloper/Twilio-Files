
import express from "express";
import dotenv from "dotenv";
import twilio from "twilio";

dotenv.config();

const app = express();
const VoiceResponse = twilio.twiml.VoiceResponse;

const PORT = process.env.PORT || 3000;
const PUBLIC_URL = process.env.PUBLIC_URL?.replace(/\/$/, "");

app.use(express.urlencoded({ extended: false }));
app.use("/audios", express.static("src/audios"));

app.get("/", (req, res) => {
  res.send("Agente telefônico online.");
});

app.post("/voice", (req, res) => {
  const resposta = new VoiceResponse();

  const gather = resposta.gather({
    numDigits: 1,
    action: `${PUBLIC_URL}/opcao`,
    method: "POST",
    timeout: 8
  });

  gather.play(`${PUBLIC_URL}/audios/bip.mp3`);

  resposta.redirect(`${PUBLIC_URL}/voice`);

  res.type("text/xml").send(resposta.toString());
});

app.post("/opcao", (req, res) => {
  const resposta = new VoiceResponse();
  const opcao = req.body.Digits;

  if (opcao === "1") {
    resposta.say("Voce pressionou 1.");
  } else if (opcao === "2") {
    resposta.say("Voce pressionou 2.");
  } else {
    resposta.say("Opcao invalida.");
  }

  resposta.redirect(`${PUBLIC_URL}/voice`);

  res.type("text/xml").send(resposta.toString());
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor iniciado na porta ${PORT}`);
});


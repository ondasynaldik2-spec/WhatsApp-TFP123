require("dotenv").config();
const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys");
const pino = require("pino");
const fs = require("fs");
const axios = require("axios");

const OPENROUTER_KEY = process.env.OPENROUTER_KEY;

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("session");

  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: "silent" })
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", ({ connection, qr }) => {
    if (qr) {
      console.log("📱 Отсканируй QR-код в WhatsApp");
    }

    if (connection === "open") {
      console.log("✅ Verity запущен!");
    }

    if (connection === "close") {
      console.log("❌ Соединение закрыто");
      startBot();
    }
  });


  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];

    if (!msg.message || msg.key.fromMe) return;

    const text =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text;

    if (!text) return;


    if (text.toLowerCase() === "verity") {
      await sock.sendMessage(msg.key.remoteJid, {
        text: "🖤 Verity онлайн. Чем помочь?"
      });
      return;
    }


    try {
      const response = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "openai/gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
              "Ты Verity — умный, спокойный и уверенный WhatsApp AI помощник. Отвечай коротко и полезно."
            },
            {
              role: "user",
              content: text
            }
          ]
        },
        {
          headers: {
            Authorization: `Bearer ${OPENROUTER_KEY}`,
            "Content-Type": "application/json"
          }
        }
      );


      const answer =
        response.data.choices[0].message.content;


      await sock.sendMessage(msg.key.remoteJid, {
        text: "🖤 Verity:\n\n" + answer
      });


    } catch (err) {
      console.log(err);
      await sock.sendMessage(msg.key.remoteJid, {
        text: "⚠️ Ошибка Verity"
      });
    }

  });
}

startBot();

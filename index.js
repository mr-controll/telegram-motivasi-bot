const fetch = require("node-fetch");
const cron = require("node-cron");
const motivasiList = require("./motivasi.json");
const { keepAlive } = require("./keep_alive");

const TELEGRAM_TOKEN = "8483642452:AAHnxpCTpH7sSKJX7yI8L6ohohC2fW0k_3U";
const TELEGRAM_CHAT_ID = "1166735483";

function getMotivasi() {
  const index = Math.floor(Math.random() * motivasiList.length);
  return `💡 Motivasi Harian:\n${motivasiList[index]}`;
}

async function kirimNotifikasiTelegram(pesan) {
  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: pesan,
      }),
    });

    if (!res.ok) throw new Error("Gagal kirim notifikasi");
    console.log("✅ Notifikasi terkirim:", pesan);
  } catch (err) {
    console.error("❌ Gagal kirim:", err.message);
  }
}

// Notifikasi saat bot aktif
kirimNotifikasiTelegram("🚀 Bot Telegram motivasi harian aktif!");

// Jadwal cron: (UTC + 8 jam untuk WITA)
cron.schedule("0 2 * * *", () => {
  // jam 10:00 WITA
  kirimNotifikasiTelegram(getMotivasi());
});
cron.schedule("0 6 * * *", () => {
  // jam 14:00 WITA
  kirimNotifikasiTelegram(getMotivasi());
});
cron.schedule("0 13 * * *", () => {
  // jam 20:00 WITA
  kirimNotifikasiTelegram(getMotivasi());
});

// Jaga Replit tetap hidup
keepAlive();

// kirimNotifikasiTelegram(getMotivasi());

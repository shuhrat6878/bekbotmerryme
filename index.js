require("dotenv").config();
const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
const PORT = process.env.PORT || 3000;

// 🔑 Bot token va guruh ID .env faylda
const TOKEN = process.env.TOKEN;
const CHAT_ID = process.env.CHAT_ID;

if (!TOKEN) {
  console.error("❌ BOT TOKEN topilmadi. .env faylni tekshiring!");
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });
let users = []; // Foydalanuvchilar ro‘yxati
let lastMessageId = null; // Oxirgi yuborilgan xabar ID

// ✅ Foydalanuvchi qo‘shish
function addUser(chatId) {
  if (!users.includes(chatId)) {
    users.push(chatId);
    console.log(`✅ Yangi user qo‘shildi: ${chatId}`);
  }
}

// 📤 Biznes ma’lumotlarini yuborish
async function sendBusinessInfo() {
  const message = `Bizda:  

📸 Professional fotosessiyalar  
🎥 Video suratga olish xizmatlari  
🎂 To‘y va tadbirlarni yoritish  

📢 Bek Marry Me Foto  

🏢 Manzil: Parkent FXDIO orqa tarafida  
📞 Telefon: +998 93 135 34 30  
🌐 Telegram: @ZetZet777  

ℹ️ Qo‘shimcha barcha ma’lumotlar telefon orqali yoki Telegram orqali beriladi.  
TG guroup => https://t.me/Parkent_foto_zona777  

Bot orqali ma’lumot olish: @parkentfotozona_bot`;

  try {
    // Avvalgi xabarni o‘chirish
    if (lastMessageId) {
      await bot.deleteMessage(CHAT_ID, lastMessageId).catch(() => {});
      console.log(`🗑️ Eski xabar o‘chirildi: ${lastMessageId}`);
    }

    // Yangi xabar yuborish
    const sent = await bot.sendMessage(CHAT_ID, message, {
      parse_mode: "HTML",
      disable_web_page_preview: true,
    });

    lastMessageId = sent.message_id;
    console.log(`📨 Yangi xabar yuborildi: ${lastMessageId}`);
  } catch (err) {
    console.error("❌ Guruhga yuborib bo‘lmadi:", err.message);
  }
}

// 🔄 Har 10 daqiqada xabar yuborish
setInterval(sendBusinessInfo, 60 * 60 * 1000);

// 🚀 Telegram komandalar
bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;
  console.log("Guruh yoki user ID:", chatId);

  addUser(chatId);

  await bot.sendMessage(chatId, `👋 Salom! Biz sizga o‘z xizmatlarimizni taklif qilamiz!  

📸 Professional fotosessiyalar  
🎥 Video suratga olish xizmatlari  
🎂 To‘y va tadbirlarni yoritish  

📢 Bek Marry Me Foto  

🏢 Manzil: Parkent FXDIO orqa tarafida  
📞 Telefon: +998 93 135 34 30  
🌐 Telegram: @ZetZet777  

ℹ️ Qo‘shimcha barcha ma’lumotlar telefon orqali yoki Telegram orqali beriladi.  
TG guroup => https://t.me/Parkent_foto_zona777  

Bot orqali ma’lumot olish: @parkentfotozona_bot`);
});

// 🚀 Express serverni ishga tushirish
app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT}-portda ishlayapti`,3000);
  sendBusinessInfo(); // Dastur ishga tushganda darhol yuboriladi
});

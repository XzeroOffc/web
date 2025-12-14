//bot.js

const { Telegraf } = require("telegraf");
const fs = require("fs");

const BOT_TOKEN = "8542868650:AAGX7OYwbzy1MhC6mTmg7khXrAOz45muQBI";
const ADMIN_CHAT_ID = "-1003655756258";

const bot = new Telegraf(BOT_TOKEN);

// ========= UTIL =========
function load(file){
  if(!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file));
}
function save(file,data){
  fs.writeFileSync(file, JSON.stringify(data,null,2));
}
function isAdmin(ctx){
  return String(ctx.chat.id) === ADMIN_CHAT_ID;
}

// ========= USER REGISTER =========
bot.start(ctx=>{
  const users = load("users.json");
  if(ctx.from.username){
    users[ctx.from.username] = ctx.chat.id;
    save("users.json", users);
    ctx.reply("✅ Akun kamu terdaftar. Tunggu produk dikirim.");
  }else{
    ctx.reply("❌ Aktifkan username Telegram dulu.");
  }
});

// ========= PRODUK =========
bot.command("addproduk", ctx=>{
  if(!isAdmin(ctx)) return;
  const [name, price] = ctx.message.text.replace("/addproduk","").split("|");
  const data = load("products.json");
  data[name.trim()] = Number(price);
  save("products.json", data);
  ctx.reply("✅ Produk ditambahkan");
});

bot.command("setharga", ctx=>{
  if(!isAdmin(ctx)) return;
  const [name, price] = ctx.message.text.replace("/setharga","").split("|");
  const data = load("products.json");
  if(!data[name.trim()]) return ctx.reply("❌ Produk tidak ada");
  data[name.trim()] = Number(price);
  save("products.json", data);
  ctx.reply("✅ Harga diupdate");
});

bot.command("listproduk", ctx=>{
  if(!isAdmin(ctx)) return;
  const data = load("products.json");
  let msg="📦 PRODUK\n\n";
  for(let p in data){
    msg+=• ${p} — Rp${data[p]}\n;
  }
  ctx.reply(msg);
});

// ========= KIRIM PRODUK =========
bot.command("sendproduk", ctx=>{
  if(!isAdmin(ctx)) return;
  const [username, isi] = ctx.message.text.replace("/sendproduk","").split("|");
  const users = load("users.json");
  const chatId = users[username.replace("@","")];
  if(!chatId) return ctx.reply("❌ User belum /start bot");

  bot.telegram.sendMessage(chatId,
🎉 PESANAN BERHASIL 🎉

📦 Produk:
${isi}

Terima kasih telah order 🙏
  );

  ctx.reply("✅ Produk terkirim");
});

bot.launch();
console.log("Bot aktif");
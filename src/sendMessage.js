export async function sendTelegramMessage(name, email, message) {
  const token = "Сіздің_Telegram_Bot_Token";  // BotFather арқылы алынған
  const chat_id = "Сіздің_chat_id";            // Сіздің Telegram ID немесе топ
  const text = `Жаңа хабарлама:\nАты: ${name}\nEmail: ${email}\nХабарлама: ${message}`;

  const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chat_id}&text=${encodeURIComponent(text)}`;

  const response = await fetch(url);
  return response.json();
}

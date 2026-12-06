exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  const token = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;

  if (!token || !chatId) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Server is not configured" })
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");

    const plans = Array.isArray(data.plans) ? data.plans : [];

    const lines = [
      "💌 Марічка відповіла на запрошення!",
      "💗 Відповідь: " + (data.answer || "не вказала"),
      "",
      "✨ Варіанти: " + (plans.length ? plans.join(", ") : "не вибрано"),
      "📝 Свій варіант: " + (data.other || "—"),
      "📅 Дата: " + (data.date || "не вказала"),
      "🕒 Час: " + (data.time || "не вказала"),
      "💗 Побажання: " + (data.wish || "—")
    ];

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: lines.join("\n")
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      return {
        statusCode: 502,
        body: JSON.stringify({ error: "Telegram delivery failed" })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true })
    };

  } catch (error) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Invalid request" })
    };
  }
};

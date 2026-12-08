export async function sendWhatsAppMessage(phone, parameters) {
  const graphUrl = `https://graph.facebook.com/v20.0/${process.env.WA_PHONE_NUMBER_ID}/messages`;
  const response = await fetch(graphUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WA_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: `591${76243108}`, // Replace with the actual phone number
      type: "template",
      template: {
        name: "cita_agendada",
        language: { code: "es" },
        components: [
          {
            type: "body",
            parameters: parameters.map((text) => ({ type: "text", text })),
          },
        ],
      },
    }),
  });
  return response.ok;
}

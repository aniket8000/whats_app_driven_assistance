const twilio = require("twilio");
require("dotenv").config();

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

async function sendMessage(body) {
  try {
    const res = await client.messages.create({
      from: process.env.TWILIO_PHONE_NUMBER,
      to: process.env.RECIPIENT_PHONE_NUMBER,
      body,
    });
    console.log("✅ Sent:", res.sid);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

module.exports = { sendMessage };

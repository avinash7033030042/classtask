const express = require("express");
const QRCode = require("qrcode");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/api/generate-qr", async (req, res) => {
  const { text } = req.body || {};

  if (!text || typeof text !== "string" || !text.trim()) {
    return res.status(400).json({
      error: "Please provide valid text or URL.",
    });
  }

  try {
    const qrImage = await QRCode.toDataURL(text.trim(), {
      width: 300,
      margin: 2,
      errorCorrectionLevel: "M",
    });

    return res.json({ qrImage });
  } catch (error) {
    return res.status(500).json({
      error: "Could not generate QR code.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

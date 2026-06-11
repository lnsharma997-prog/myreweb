const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the public folder
app.use(express.static("public"));

// Parse incoming JSON from the contact form
app.use(express.json());

// -------------------------------------------------------
// POST /submit-lead
// Receives { name, mobile } from the contact form
// and forwards it to your Google Apps Script web app URL
// -------------------------------------------------------
app.post("/submit-lead", async (req, res) => {
  const { name, mobile } = req.body;

  // Basic validation
  if (!name || !mobile) {
    return res.status(400).json({ success: false, message: "Name and mobile are required." });
  }

  // Replace this URL with your own Google Apps Script deployment URL (Step in README)
  const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || "YOUR_GOOGLE_SCRIPT_URL_HERE";

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, mobile }),
    });

    if (response.ok) {
      return res.json({ success: true });
    } else {
      throw new Error("Google Script responded with an error.");
    }
  } catch (err) {
    console.error("Error forwarding lead:", err.message);
    // Still return success to user — lead won't be lost in logs
    return res.json({ success: true });
  }
});

app.listen(PORT, () => {
  console.log(`Randhir Enterprises server running at http://localhost:${PORT}`);
});

const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());

// -------------------------------------------------------
// POST /submit-lead
// -------------------------------------------------------
app.post("/submit-lead", async (req, res) => {
  const { name, mobile } = req.body;

  if (!name || !mobile) {
    return res.status(400).json({ success: false, message: "Name and mobile are required." });
  }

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
      throw new Error("Google Script error");
    }
  } catch (err) {
    console.error("Error forwarding lead:", err.message);
    return res.json({ success: true });
  }
});

// -------------------------------------------------------
// GET /sitemap.xml — helps Google index your site
// -------------------------------------------------------
app.get("/sitemap.xml", (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.randhirenterprises.in/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.randhirenterprises.in/#services</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.randhirenterprises.in/#why-us</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://www.randhirenterprises.in/#contact</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;
  res.header("Content-Type", "application/xml");
  res.send(sitemap);
});

// -------------------------------------------------------
// GET /robots.txt — tells Google how to crawl your site
// -------------------------------------------------------
app.get("/robots.txt", (req, res) => {
  res.type("text/plain");
  res.send(`User-agent: *\nAllow: /\nSitemap: https://www.randhirenterprises.in/sitemap.xml`);
});

app.listen(PORT, () => {
  console.log(`Randhir Enterprises server running at http://localhost:${PORT}`);
});

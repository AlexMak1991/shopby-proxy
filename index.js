const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.get("/proxy", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).send("No URL provided");

  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
  });
  const text = await response.text();
  res.setHeader("Content-Type", "text/html");
  res.send(text);
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Proxy server is running");
});

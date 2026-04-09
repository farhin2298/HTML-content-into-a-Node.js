const express = require("express");
const cors = require("cors");
const cheerio = require("cheerio");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/parse", (req, res) => {
  const html = req.body.html;

  const $ = cheerio.load(html);

  const headings = [];
  $("h1").each((i, el) => {
    headings.push($(el).text());
  });

  res.json({ headings });
});

app.listen(5000, () => console.log("Server running on 5000"));
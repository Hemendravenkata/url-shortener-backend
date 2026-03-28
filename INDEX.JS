const express = require("express");
const mongoose = require("mongoose");
const { nanoid } = require("nanoid");

const app = express();
app.use(express.json());

// ✅ DB connection
mongoose.connect("mongodb+srv://fooduser:swiggy@cluster0.ljkh0nf.mongodb.net/urlDB")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// ✅ MODEL
const Url = mongoose.model("Url", {
  shortId: String,
  originalUrl: String,
  clicks: { type: Number, default: 0 }
});

// ✅ SHORTEN API
app.post("/shorten", async (req, res) => {
  try {
    const { url } = req.body;

   if (!url || !url.startsWith("http")) {
  return res.status(400).json({ error: "Invalid URL. Must start with http/https" });
}

    // optional: check duplicate
    const existing = await Url.findOne({ originalUrl: url });
    if (existing) {
      return res.json({
        shortUrl: `http://localhost:3000/${existing.shortId}`
      });
    }

    const shortId = nanoid(6);

    await Url.create({
      shortId,
      originalUrl: url
    });

    return res.json({
      shortUrl: `http://localhost:3000/${shortId}`
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ REDIRECT API
app.get("/:id", async (req, res) => {
  try {
    const url = await Url.findOne({ shortId: req.params.id });

    if (url) {
      url.clicks++;
      await url.save();
      return res.redirect(url.originalUrl);
    }

    return res.status(404).send("URL not found");

  } catch (err) {
    res.status(500).send("Server error");
  }
});

// ✅ SERVER START (always last)
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
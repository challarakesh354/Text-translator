const axios = require("axios");

exports.translateText = async (req, res) => {
  const { text, fromLang, toLang } = req.body;

  if (!text) {
    return res.status(400).json({ error: "No text provided" });
  }

  try {
    const response = await axios({
      method: "get",
      url: "https://api.mymemory.translated.net/get",
      params: {
        q: text,
        langpair: `${fromLang}|${toLang}`
      },
      timeout: 10000, // ⬅ important
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    res.json({
      translatedText: response.data.responseData.translatedText
    });
  } catch (error) {
    console.error("MyMemory error:", error.message);
    res.status(500).json({ error: "Translation failed" });
  }
};

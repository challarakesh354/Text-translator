
import { useState } from "react";
import axios from "axios";

const languages = [
  { code: "en", name: "English" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "hi", name: "Hindi" },
  { code: "te", name: "Telugu" },
  { code: "ja", name: "Japanese" },
  { code: "zh", name: "Chinese" },
  { code: "ar", name: "Arabic" },
  { code: "ru", name: "Russian" },
  { code: "pt", name: "Portuguese" }
];

export default function Translator() {
  const [text, setText] = useState("");
  const [fromLang, setFromLang] = useState("en");
  const [toLang, setToLang] = useState("fr");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function translate() {
    if (!text.trim()) {
      setResult("Please enter text");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/translate", {
        text,
        fromLang,
        toLang
      });
      setResult(res.data.translatedText);
    } catch {
      setResult("Server or API error");
    }
    setLoading(false);
  }

  return (
    <div className="translator">
      <textarea
        placeholder="Type text here..."
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <div className="language-select">
        <select value={fromLang} onChange={e => setFromLang(e.target.value)}>
          {languages.map(l => (
            <option key={l.code} value={l.code}>{l.name}</option>
          ))}
        </select>

        <select value={toLang} onChange={e => setToLang(e.target.value)}>
          {languages.map(l => (
            <option key={l.code} value={l.code}>{l.name}</option>
          ))}
        </select>
      </div>

      <button onClick={translate} disabled={loading}>
        {loading ? "Translating..." : "Translate"}
      </button>

      <p>{result}</p>
    </div>
  );
}

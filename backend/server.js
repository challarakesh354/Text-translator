
const express = require("express");
const cors = require("cors");
const routes = require("./routes/translateRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_, res) => res.send("Backend running"));
app.use("/api/translate", routes);

app.listen(5000, () => console.log("Server running on port 5000"));

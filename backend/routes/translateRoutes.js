
const router = require("express").Router();
const { translateText } = require("../controllers/translateController");
router.post("/", translateText);
module.exports = router;

const router = require("express").Router();
const auth = require("../middleware/auth");
const { mine, cancel } = require("../controllers/bookingController");

router.get("/mine", auth, mine);
router.delete("/:id", auth, cancel);

module.exports = router;

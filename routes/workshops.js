const router = require("express").Router();
const auth = require("../middleware/auth");
const requireStaff = require("../middleware/requireStaff");
const { list, create, update, remove, book } = require("../controllers/workshopController");

router.get("/", list);
router.post("/", auth, requireStaff, create);
router.patch("/:id", auth, requireStaff, update);
router.delete("/:id", auth, requireStaff, remove);
router.post("/:id/bookings", auth, book);

module.exports = router;

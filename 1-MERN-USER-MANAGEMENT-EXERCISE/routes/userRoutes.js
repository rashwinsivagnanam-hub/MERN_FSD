const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

const {
    createUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
} = require("../controllers/userController");


router.get("/", protect, getAllUsers);
router.get("/:id", protect, getAUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);


module.exports = router;

const express = require("express");
const router = express.Router();

const {
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
} = require("../controllers/userController");

// GET ALL USERS
router.get("/", getAllUsers);

// GET A SINGLE USER
router.get("/:id", getAUser);

// UPDATE USER
router.put("/:id", updateUser);

// DELETE USER
router.delete("/:id", deleteUser);

module.exports = router;

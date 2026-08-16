const express = require("express");

const authenticateToken = require("../middleware/authMiddleware");

const {
    getMyCourses
} = require("../controllers/studentController");

const router = express.Router();


// Get courses belonging to logged-in student
router.get(
    "/courses",
    authenticateToken,
    getMyCourses
);


module.exports = router;
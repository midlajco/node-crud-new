import express from "express";

const router =express.Router();

// GET all users
router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Get all users"
    });
});

// GET user by ID
router.get("/:id", (req, res) => {
    res.status(200).json({
        success: true,
        message: `Get user with ID ${req.params.id}`
    });
});

// CREATE user
router.post("/", (req, res) => {
    res.status(201).json({
        success: true,
        message: "Create user"
    });
});

// UPDATE user
router.put("/:id", (req, res) => {
    res.status(200).json({
        success: true,
        message: `Update user with ID ${req.params.id}`
    });
});

// DELETE user
router.delete("/:id", (req, res) => {
    res.status(200).json({
        success: true,
        message: `Delete user with ID ${req.params.id}`
    });
});

export default router;

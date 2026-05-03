const express = require("express");
const router = express.Router();
const cloudinary = require("../config/cloudinary");

router.post("/", async (req, res) => {

    console.log("REQUEST RECEIVED:", req.body);

    try {
        const { image } = req.body;

        const result = await cloudinary.uploader.upload(image);

        res.json({ url: result.secure_url });
    } catch (error) {
        console.error("CLOUDINARY ERROR:", error);
        res.status(500).json({ error: "Upload failed" });
    }
});

module.exports = router;
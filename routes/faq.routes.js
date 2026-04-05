const express = require("express");
const { getAllFaqs, createFaq, deleteFaq } = require("../controllers/faq.controller");
const router = express.Router();

router.get("/", getAllFaqs);
router.post("/add", createFaq);
router.delete("/:id", deleteFaq);

module.exports = router;
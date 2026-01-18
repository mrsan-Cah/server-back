import express from "express";
import { seedBooks, getBooks, getBook, purchaseBooks } from "../controllers/bookController.js";

const router = express.Router();

router.post("/seed", seedBooks);       // seed database
router.get("/", getBooks);             // get all available books
router.get("/:id", getBook);           // get book details
router.post("/purchase", purchaseBooks); // mark purchased books

export default router;

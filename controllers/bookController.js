import Book from "../models/Book.js";
import sampleBooks from "../data/sampleBooks.js"; // default import

// Seed the database with sample books
export const seedBooks = async (req, res) => {
  try {
    // Remove all existing books
    await Book.deleteMany();

    // Insert sample books with an "available" field
    const booksWithAvailability = sampleBooks.map(book => ({ ...book, available: true }));
    const inserted = await Book.insertMany(booksWithAvailability);

    res.status(201).json({
      msg: "Books seeded successfully!",
      count: inserted.length,
      books: inserted,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to seed books", error: err.message });
  }
};

// Get all available books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find({ available: true });
    res.status(200).json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to fetch books", error: err.message });
  }
};

// Get a single book by ID
export const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: "Book not found" });
    res.status(200).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to fetch book", error: err.message });
  }
};

// Mark books as purchased (set available = false)
export const purchaseBooks = async (req, res) => {
  try {
    const { bookIds } = req.body; // array of book IDs
    if (!bookIds || !Array.isArray(bookIds))
      return res.status(400).json({ msg: "bookIds must be an array" });

    await Book.updateMany(
      { _id: { $in: bookIds } },
      { $set: { available: false } }
    );

    const updatedBooks = await Book.find({ _id: { $in: bookIds } });
    res.status(200).json({
      msg: "Purchase successful! Books updated.",
      purchased: updatedBooks,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to purchase books", error: err.message });
  }
};

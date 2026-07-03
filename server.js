const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  {
    id: 1,
    title: "Python Programming",
    author: "Guido van Rossum",
  },
  {
    id: 2,
    title: "JavaScript Basics",
    author: "Brendan Eich",
  },
];

// GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

// POST new book
app.post("/books", (req, res) => {
  const book = req.body;
  books.push(book);

  res.status(201).json({
    message: "Book Added Successfully",
    book,
  });
});

// PUT update book
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book Not Found",
    });
  }

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;

  res.json({
    message: "Book Updated Successfully",
    book,
  });
});

// DELETE book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  books = books.filter((b) => b.id !== id);

  res.json({
    message: "Book Deleted Successfully",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
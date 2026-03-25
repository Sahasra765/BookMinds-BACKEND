let books = [];

const getBooks = (req, res) => {
  res.json(books);
};

const addBook = (req, res) => {
  const book = req.body;
  books.push(book);
  res.json({ message: "Book added", book });
};

module.exports = { getBooks, addBook };
const express = require('express');
const app = express();
const PORT = 3000;

const books = [
    { id: 1, title: 'Project Hail Mary', author: 'Andy Weir' },
    { id: 2, title: 'Dune', author: 'Frank Herbert' },
];

app.get('/books', (req, res) => {
  res.statusCode = 200; // 200 OK zy el fol ya m3alem
  res.json(books);
});

app.get('/books/:id', (req, res) => {
  // return book with specific id
  let req_id = parseInt(req.params.id);
  books.forEach((book) => {
      if (book.id === req_id) {
        res.json(book);
        res.statusCode = 200; // 200 OK, book was found
        return;
    }
  });
  // if we reached here, no book had the same id 
  res.statusCode = 404; // 404 not found :(
});

app.delete('/books/:id', (req, res) => {
    // delete book with specific id or returns 404 if not found
    let req_id = parseInt(req.params.id);
    books.forEach((book, index) => {
        if (book.id === req_id) {
            books.splice(index, 1);
            res.statusCode = 204; // 204 No Content, book was found and deleted
            return;
        }
    });
    // if we reached this point that means no book with that id existed
    res.statusCode = 404; // 404 book not found
});

app.post('/books', (req, res) => {
    // create a new book with title and author specified in the request.
    const { title, author } = req.body;
    // if no title & author provided, return 400 Bad Request
    if (!title || !author) {
        res.statusCode = 400; 
        return;
    }
    const newBook = { id: books.length + 1, title, author };
    books.push(newBook);
    res.statusCode = 201; // 201 Created, new book was created
    res.json(newBook);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
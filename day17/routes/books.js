
const express = require('express');
const router = express.Router();

let books = [
    { id: 1, title: 'JavaScript Basics' },
    { id: 2, title: 'Learning Node.js' },
    { id: 3, title: 'Express.js Guide' }
];

// GET all books
router.get('/', (req, res) => {
    res.json(books);
});

// GET book by ID
router.get('/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
});

// POST a new book
router.post('/', (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            error: 'Book title is required'
        });
    }

    const newBook = {
        id: books.length ? Math.max(...books.map(b => b.id)) + 1 : 1,
        title: title.trim()
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

module.exports = router;

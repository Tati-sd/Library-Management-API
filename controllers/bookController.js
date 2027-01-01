const Book = require('../models/Book');

// @desc    Add a new book
// @route   POST /api/books
const addBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);

        res.status(201).json({
            message: 'Book added successfully',
            book
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'A book with this ISBN already exists'
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
};

// @desc    Get all books
// @route   GET /api/books
const getBooks = async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve books'
        });
    }
};

// @desc    Get one book
// @route   GET /api/books/:id
const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(book);
    } catch (error) {
        const status = error.name === 'CastError' ? 400 : 500;

        res.status(status).json({
            message: status === 400 ? 'Invalid book ID' : 'Failed to retrieve book'
        });
    }
};

// @desc    Update a book
// @route   PUT /api/books/:id
const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book updated successfully',
            book
        });
    } catch (error) {
        const status = error.code === 11000 ||
            error.name === 'ValidationError' ||
            error.name === 'CastError' ? 400 : 500;

        res.status(status).json({
            message: error.code === 11000
                ? 'This ISBN already exists'
                : error.message
        });
    }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully'
        });
    } catch (error) {
        const status = error.name === 'CastError' ? 400 : 500;

        res.status(status).json({
            message: 'Failed to delete book'
        });
    }
};

module.exports = {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
};
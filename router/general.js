const express = require('express');
const axios = require('axios');   // import axios
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


// Register a new user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;   // get username and password from request body

    // Check if username and password are provided
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }

    // Check if username already exists
    if (users.find(user => user.username === username)) {
        return res.status(400).json({ message: "Username already exists" });
    }

    // Add the new user
    users.push({ username, password });
    return res.status(200).json({ message: "User registered successfully" });
});


public_users.get('/', async (req, res) => {
    try {
        const response = await axios.get('/booksdb.js'); 
        const allBooks = response.data; 

        return res.status(200).send(JSON.stringify(allBooks, null, 4));
    } catch (error) {
        return res.status(500).json({ message: "Error fetching books", error: error.message });
    }
});


// Get book details based on ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
    const isbn = req.params.isbn;

    try {
        // Simulate async fetching of books
        const response = await axios.get('https://kdalalhp-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/booksdb.js');
        const allBooks = response.data;

        const book = allBooks[isbn];
        if (book) {
            return res.status(200).send(JSON.stringify(book, null, 4));
        } else {
            return res.status(404).json({ message: "Book not found" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error fetching book details", error: error.message });
    }
});

  
// Get book details based on author
const express = require('express');
let books = require("./booksdb.js");
const axios = require('axios');
const public_users = express.Router();

// Get book details based on author using async-await
public_users.get('/author/:author', async (req, res) => {
    const authorName = req.params.author.toLowerCase();

    try {
        // Simulate async fetching of books
        const response = await axios.get('https://kdalalhp-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/booksdb.js');
        const allBooks = response.data;

        // Filter books by author (case-insensitive)
        const matchingBooks = Object.values(allBooks).filter(book => book.author.toLowerCase() === authorName);

        if (matchingBooks.length > 0) {
            return res.status(200).send(JSON.stringify(matchingBooks, null, 4));
        } else {
            return res.status(404).json({ message: "No books found for this author" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error fetching books", error: error.message });
    }
});


// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const titleName = req.params.title.toLowerCase();    // get title from URL
    const allBooks = Object.values(books);              // convert books object to array

    // Filter books by title (case-insensitive)
    const matchingBooks = allBooks.filter(book => book.title.toLowerCase() === titleName);

    if (matchingBooks.length > 0) {
        return res.status(200).send(JSON.stringify(matchingBooks, null, 4));  // pretty JSON
    } else {
        return res.status(404).json({ message: "No books found with this title" });
    }
});


// Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;        // get ISBN from URL
    const book = books[isbn];            // fetch the book from books object

    if (book) {
        return res.status(200).send(JSON.stringify(book.reviews, null, 4));  // pretty JSON
    } else {
        return res.status(404).json({ message: "Book not found" });
    }
});


module.exports.general = public_users;

const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
}

const authenticatedUser = (username,password)=>{ //returns boolean
//write code to check if username and password match the one we have in records.
}

//only registered users can login
regd_users.post("/login", (req, res) => {
    const { username, password } = req.body;

    // 1. Check if username and password are provided
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }

    // 2. Check if user exists
    if (!isValid(username)) {
        return res.status(401).json({ message: "User not registered" });
    }

    // 3. Check if password matches
    if (!authenticatedUser(username, password)) {
        return res.status(401).json({ message: "Incorrect password" });
    }

    // 4. Generate JWT token
    const token = jwt.sign({ username }, "fingerprint_customer", { expiresIn: "1h" });

    // 5. Save credentials and token in session
    req.session.authorization = {
        username: username,
        accessToken: token
    };

    return res.status(200).json({ message: "User logged in successfully", token });
});


// Add a book review
// Add or modify a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;                // get ISBN from URL
    const review = req.query.review;             // get review from query parameter

    // Check if the book exists
    const book = books[isbn];
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    // Get the username from session
    if (!req.session.authorization || !req.session.authorization.username) {
        return res.status(401).json({ message: "User not logged in" });
    }
    const username = req.session.authorization.username;

    // Add or update the review
    book.reviews[username] = review;

    return res.status(200).json({ message: "Review added/updated successfully", reviews: book.reviews });
});

// Delete a book review
regd_users.delete("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;

    // Check if the book exists
    const book = books[isbn];
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    // Get the username from session
    if (!req.session.authorization || !req.session.authorization.username) {
        return res.status(401).json({ message: "User not logged in" });
    }
    const username = req.session.authorization.username;

    // Check if the user has a review to delete
    if (book.reviews[username]) {
        delete book.reviews[username];  // delete the user's review
        return res.status(200).json({ message: "Review deleted successfully", reviews: book.reviews });
    } else {
        return res.status(404).json({ message: "No review found for this user to delete" });
    }
});


module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;

# Book Management REST API

## Description
A simple REST API built using Node.js and Express.js to manage books.

## Features
- Get all books
- Add a new book
- Delete a book

## Technologies Used
- Node.js
- Express.js
- Thunder Client

## API Endpoints

### GET
GET /books
Returns all books.

### POST
POST /books
Adds a new book.

Example:
{
  "title": "C Programming",
  "author": "Dennis Ritchie"
}

### DELETE
DELETE /books/:id
Deletes a book by ID.

## Run the Project

1. Install dependencies:
```
npm install
```

2. Start the server:
```
node server.js
```

3. Open:
```
http://localhost:3000/books
```

## Author
Saloni Joshi
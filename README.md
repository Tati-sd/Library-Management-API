 # Library Management System API

A RESTful API for managing books and library members, built with Node.js, Express.js, MongoDB, and Mongoose.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv

## Features

### Books
- Add a new book
- View all books
- View a book by ID
- Update book details
- Delete a book

### Members
- Register a new member
- View all members
- View a member by ID
- Update member details
- Delete a member

## Project Structure

```text
Library-Management-API/
├── config/
├── controllers/
├── models/
├── routes/
├── server.js
├── package.json
└── .gitignore
```

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

4. Start the development server:

```bash
npm run dev
```

## API Base URL

`http://localhost:5000`

## Screenshots
 ## Screenshots

### API Running in Browser
![API Home](screenshots/API-Webpage.png)

### Project Structure in VS Code
![Project Structure](screenshots/VS-Code-look.png)

## Author

Tati Debisa

// insert_books.js
const { MongoClient } = require("mongodb");

async function run() {
  const uri = "mongodb://127.0.0.1:27017"; 
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db("plp_bookstore");
    const books = db.collection("books");

    const sampleBooks = [
      {
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        genre: "Programming",
        published_year: 1999,
        price: 45,
        in_stock: true,
        pages: 352,
        publisher: "Addison-Wesley"
      },
      {
        title: "Clean Code",
        author: "Robert C. Martin",
        genre: "Programming",
        published_year: 2008,
        price: 50,
        in_stock: true,
        pages: 464,
        publisher: "Prentice Hall"
      },
      {
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Self-help",
        published_year: 2018,
        price: 25,
        in_stock: true,
        pages: 320,
        publisher: "Penguin"
      },
      {
        title: "1984",
        author: "George Orwell",
        genre: "Fiction",
        published_year: 1949,
        price: 15,
        in_stock: false,
        pages: 328,
        publisher: "Secker & Warburg"
      },
      {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        genre: "Fiction",
        published_year: 1960,
        price: 18,
        in_stock: true,
        pages: 281,
        publisher: "J.B. Lippincott & Co."
      },
      {
        title: "Deep Work",
        author: "Cal Newport",
        genre: "Productivity",
        published_year: 2016,
        price: 30,
        in_stock: true,
        pages: 304,
        publisher: "Grand Central"
      },
      {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        genre: "History",
        published_year: 2011,
        price: 22,
        in_stock: true,
        pages: 498,
        publisher: "Harper"
      },
      {
        title: "Educated",
        author: "Tara Westover",
        genre: "Memoir",
        published_year: 2018,
        price: 20,
        in_stock: false,
        pages: 334,
        publisher: "Random House"
      },
      {
        title: "The Lean Startup",
        author: "Eric Ries",
        genre: "Business",
        published_year: 2011,
        price: 28,
        in_stock: true,
        pages: 336,
        publisher: "Crown Business"
      },
      {
        title: "Dune",
        author: "Frank Herbert",
        genre: "Science Fiction",
        published_year: 1965,
        price: 35,
        in_stock: true,
        pages: 412,
        publisher: "Chilton Books"
      }
    ];

    await books.insertMany(sampleBooks);
    console.log("Books inserted successfully!");
  } finally {
    await client.close();
  }
}

run().catch(console.dir);

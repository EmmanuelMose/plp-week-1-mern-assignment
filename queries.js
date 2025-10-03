// queries.js

// 1. Find all books in a specific genre
db.books.find({ genre: "Fiction" })

// 2. Find books published after a certain year
db.books.find({ published_year: { $gt: 2010 } })

// 3. Find books by a specific author
db.books.find({ author: "James Clear" })

// 4. Update the price of a specific book
db.books.updateOne({ title: "Dune" }, { $set: { price: 40 } })

// 5. Delete a book by its title
db.books.deleteOne({ title: "Educated" })


//task 3
// 1. Books in stock AND published after 2010
db.books.find({ in_stock: true, published_year: { $gt: 2010 } })

// 2. Projection (only title, author, price)
db.books.find({}, { title: 1, author: 1, price: 1, _id: 0 })

// 3. Sorting by price
db.books.find().sort({ price: 1 }) // ascending
db.books.find().sort({ price: -1 }) // descending

// 4. Pagination (5 books per page)
db.books.find().skip(0).limit(5) // page 1
db.books.find().skip(5).limit(5) // page 2


//task 4

// 1. Average price by genre
db.books.aggregate([
  { $group: { _id: "$genre", avgPrice: { $avg: "$price" } } }
])

// 2. Author with most books
db.books.aggregate([
  { $group: { _id: "$author", count: { $sum: 1 } } },
  { $sort: { count: -1 } },
  { $limit: 1 }
])

// 3. Group books by decade
db.books.aggregate([
  {
    $group: {
      _id: { $subtract: [{ $divide: ["$published_year", 10] }, { $mod: [{ $divide: ["$published_year", 10] }, 1] }] },
      count: { $sum: 1 }
    }
  }
])



//task 5

// 1. Index on title
db.books.createIndex({ title: 1 })

// 2. Compound index on author + published_year
db.books.createIndex({ author: 1, published_year: -1 })

// 3. Explain() to check performance
db.books.find({ title: "Dune" }).explain("executionStats")

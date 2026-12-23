// Searching/Querying Data in MongoDB

// In MongoDB, you can query data using the `find()` method. This method allows you to retrieve documents from a collection based on specified criteria. Here are some examples of how to use the `find()` method to search for data in the `items` collection 

use harrykart

// To retrieve all documents from the `items` collection:
db.items.find()

// To find documents where the name is "Pencil":
db.items.find({name: "Pencil"})

// To find documents where the price is greater than 10:
db.items.find({price: {$gt: 10}})

// To find documents where the price is less than 10:
db.items.find({price: {$lt: 10}})

// To find documents where the quantity is between 100 and 200:
db.items.find({quantity: {$gte: 100, $lte: 200}})

// To find documents where the name is "Notebook" and the company is "Classmate":
db.items.find({name: "Notebook", company: "Classmate"})

// To find documents where the name is either "Pencil" or "Eraser":
db.items.find({name: {$in: ["Pencil", "Eraser"]}})

// To find documents where the name starts with "P":
db.items.find({name: /^P/})

// To find documents where the name ends with "k":
db.items.find({name: /k$/})

// To find documents where the name contains "not":
db.items.find({name: /not/})

// To find documents and project only the name and price fields:
db.items.find({}, {name: 1, price: 1, _id: 0})

// To find documents and sort them by price in ascending order:
db.items.find().sort({price: 1})

// To find documents and sort them by price in descending order:
db.items.find().sort({price: -1})

// To find documents and limit the number of results to 2:
db.items.find().limit(2)            

// To find documents where the name is "Pencil" or the price is greater than 10:
db.items.find({ $or: [ {name: "Pencil"}, {price: {$gt: 10}} ] })

// To find documents where the quantity is greater than 200 and project only the name and quantity fields:
db.items.find({quantity: {$gt: 200} },{name: 1, quantity: 1, _id: 0})

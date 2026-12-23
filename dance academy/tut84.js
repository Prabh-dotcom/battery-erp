//update the items in mongo db database
use harrykart

// To update a single document where the name is "Pencil" and set the price to 5:
db.items.updateOne({name: "Pencil"}, {$set: {price: 5}})

// To update all documents where the price is less than 10 and set the price to 10:
db.items.updateMany({price: {$lt: 10}}, {$set: {price: 10}})

// To update a single document where the name is "Notebook" and the company is "Classmate" and set the quantity to 100:
db.items.updateOne({name: "Notebook", company: "Classmate"}, {$set: {quantity: 100}})   

// To update all documents where the name is either "Pencil" or "Eraser" and set the company to "Stationery":
db.items.updateMany({name: {$in: ["Pencil", "Eraser"]}}, {$set: {company: "Stationery"}})

// To update all documents where the name starts with "P" and set the category to "Writing":
db.items.updateMany({name: /^P/}, {$set: {category: "Writing"}})
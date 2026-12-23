// deleting the items from mongo db database

use harrykart

// To delete a single document where the name is "Pencil":
db.items.deleteOne({name: "Pencil"})

// To delete all documents where the price is less than 10:
db.items.deleteMany({price: {$lt: 10}})         

// To delete a single document where the name is "Notebook" and the company is "Classmate":
db.items.deleteOne({name: "Notebook", company: "Classmate"})    

// To delete all documents where the name is either "Pencil" or "Eraser":
db.items.deleteMany({name: {$in: ["Pencil", "Eraser"]}})

// To delete all documents where the name starts with "P":
db.items.deleteMany({name: /^P/})
 
//to delete all documents where the quantity is 200:
db.items.deleteMany({quantity:  200})
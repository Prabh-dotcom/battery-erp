// Inserting data in MONGO DB

use harrykart

db.items.insertOne({name:"Pen", price: 10, quantity: 100})

db.items.insertMany([
    {name:"Pencil", price: 5, quantity: 200},
    {name:"Eraser", price: 3, quantity: 300},
    {name:"Notebook", price: 50, quantity: 150}
])

db.items.insertMany([
    {name:"Pencil", price: 5, quantity: 200},
    {name:"Eraser", price: 3, quantity: 300},
    {name:"Notebook", price: 50, quantity: 150 ,company:"Classmate"}
])
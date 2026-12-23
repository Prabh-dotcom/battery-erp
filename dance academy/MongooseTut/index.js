// getting-started.js

//importing required modules
const mongoose = require('mongoose');

//agar koi error aaye toh usko catch karne ke liye
main().catch(err => console.log(err));

//connectivity with MongoDB
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/harrykart');
  console.log("Connected to MongoDB successfully!");

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

//schema banao-check validation,kya data ja rha h in mongo db 
const kittySchema = new mongoose.Schema({
  name: String
});
//we have builded a schema of kittySchema and now we will create a model of it

//creating model-finalizing our schema(kittySchema is converted into kitten model)
const Kitten = mongoose.model('Kitten', kittySchema);

//creating a new instance of the model
const silence = new Kitten({ name: 'Silence' });
console.log(silence.name); // 'Silence'

//saving the instance to the database
silence.save().then(() => console.log('meow'));
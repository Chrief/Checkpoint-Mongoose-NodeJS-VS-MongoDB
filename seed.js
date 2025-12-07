const mongoose = require("mongoose");
require("dotenv").config();

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI);

// ✅ Person Schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

// ✅ Person Model
const Person = mongoose.model("Person", personSchema);

// ✅ Seed Data
const people = [
  { name: "Alice", age: 22, favoriteFoods: ["pizza", "burger"] },
  { name: "John", age: 30, favoriteFoods: ["pasta", "burritos"] },
  { name: "Mary", age: 25, favoriteFoods: ["salad", "fish"] },
  { name: "Bob", age: 40, favoriteFoods: ["steak", "fries"] },
];

// ✅ Insert Data
async function seedDB() {
  try {
    await Person.deleteMany(); // Optional: clear old data
    const result = await Person.insertMany(people);
    console.log("✅ Database Seeded Successfully:");
    console.log(result);
    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Seeding Error:", err);
  }
}

seedDB();

/**
 * personModel.js
 *
 * Implementation of the Mongoose Person schema and the functions required by the checkpoint:
 * - createAndSavePerson
 * - createManyPeople
 * - findPeopleByName
 * - findOneByFood
 * - findPersonById
 * - findEditThenSave
 * - findAndUpdate
 * - removeById
 * - removeManyPeople
 * - queryChain
 *
 * The file uses dotenv to read MONGO_URI from .env and connects using mongoose.connect().
 *
 * Each function follows Node callback style: done(err, data)
 */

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

// ------------- Functions required by the checkpoint ------------------

/**
 * createAndSavePerson(done)
 * - Creates a single Person document and saves it to the DB.
 * - Uses person.save() with promises.
 */
const createAndSavePerson = (done) => {
  // create a document instance
  const person = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["pizza", "pasta"],
  });

  // save the document using promises
  person
    .save()
    .then((data) => done(null, data))
    .catch((err) => done(err));
};

/**
 * createManyPeople(arrayOfPeople, done)
 * - Creates many Person documents using Model.create()
 * - arrayOfPeople is expected to be an array of objects like [{name:..., age:..., favoriteFoods: [...]}, ...]
 */
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople)
    .then((people) => done(null, people))
    .catch((err) => done(err));
};

/**
 * findPeopleByName(personName, done)
 * - Uses Model.find() to return an array of people matching the given name.
 */
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName })
    .then((people) => done(null, people))
    .catch((err) => done(err));
};

/**
 * findOneByFood(food, done)
 * - Uses Model.findOne() to find a single person whose favoriteFoods contains the given food.
 */
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food })
    .then((person) => done(null, person))
    .catch((err) => done(err));
};

/**
 * findPersonById(personId, done)
 * - Uses Model.findById() to find a person by _id.
 */
const findPersonById = (personId, done) => {
  Person.findById(personId)
    .then((person) => done(null, person))
    .catch((err) => done(err));
};

/**
 * findEditThenSave(personId, done)
 * - Find a person by id, add 'hamburger' to favoriteFoods, then save the updated document.
 * - Demonstrates: findById -> modify -> save
 */
const findEditThenSave = (personId, done) => {
  const foodToAdd = "hamburger";

  Person.findById(personId)
    .then((person) => {
      if (!person) throw new Error("Person not found");
      // add the food and save
      person.favoriteFoods.push(foodToAdd);
      return person.save();
    })
    .then((updatedPerson) => done(null, updatedPerson))
    .catch((err) => done(err));
};

/**
 * findAndUpdate(personName, done)
 * - Find one person by name and set their age to 20.
 * - Uses findOneAndUpdate with { new: true } to return the updated document.
 */
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  Person.findOneAndUpdate(
    { name: personName }, // search criteria
    { $set: { age: ageToSet } }, // update
    { new: true } // return the updated document
  )
    .then((updatedDoc) => done(null, updatedDoc))
    .catch((err) => done(err));
};

/**
 * removeById(personId, done)
 * - Removes a document by _id using findByIdAndDelete.
 */
const removeById = (personId, done) => {
  Person.findByIdAndDelete(personId)
    .then((removedDoc) => done(null, removedDoc))
    .catch((err) => done(err));
};

/**
 * removeManyPeople(done)
 * - Removes all people whose name is 'Mary' using Model.deleteMany()
 * - Returns the result (an object describing the outcome) to done.
 */
const removeManyPeople = (done) => {
  Person.deleteMany({ name: "Mary" })
    .then((response) => done(null, response))
    .catch((err) => done(err));
};

/**
 * queryChain(done)
 * - Find people who like 'burritos'
 * - Sort by name ascending
 * - Limit to 2 results
 * - Hide the age field (exclude age)
 * - Execute the query and pass results to done(err, data)
 */
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort("name") // sort by name (ascending)
    .limit(2) // limit to 2 results
    .select("-age") // hide the age field (prefix '-' to exclude)
    .exec()
    .then((data) => done(null, data))
    .catch((err) => done(err));
};

// Export all functions and the Person model so tests or other files can import them
module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
  Person, // exported in case user wants direct access to the model
};

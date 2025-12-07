const pm = require("./personModel");

// Example: create and save one person
pm.createAndSavePerson((err, data) => {
  if (err) return console.error("Error:", err);
  console.log("createAndSavePerson result:", data);

  // then create many people as an example
  const many = [
    { name: "Alice", age: 30, favoriteFoods: ["burritos", "salad"] },
    { name: "Bob", age: 22, favoriteFoods: ["pizza"] },
    { name: "Mary", age: 40, favoriteFoods: ["burritos", "fish"] },
  ];

  pm.createManyPeople(many, (err, people) => {
    if (err) return console.error(err);
    console.log("createManyPeople:", people);

    // find people by name
    pm.findPeopleByName("Alice", (err, found) => {
      if (err) return console.error(err);
      console.log("findPeopleByName Alice:", found);

      // chain example
      pm.queryChain((err, data) => {
        if (err) return console.error(err);
        console.log("queryChain (burritos):", data);
        // Close mongoose when done so node can exit
        pm.Person.db.close();
      });
    });
  });
});

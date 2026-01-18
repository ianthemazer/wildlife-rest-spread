/* Task 1: Track Animal Sightings */
// TODO: Write a function with rest parameters to print sightings of different animals within the sanctuary. This function should accept an arbitrary number of animal names.
function trackSightings(...animals) {
    animals.forEach(animal => {
        console.log(`Sighting recorded: ${animal}`);
    });
}

/* Task 2: Merge Habitat Areas */
const forestHabitats = ["Forest A", "Forest B"];
const savannahHabitats = ["Savannah C", "Savannah D"];
// TODO: You are given two arrays of habitat names. Use the spread operator to combine them into a comprehensive list of protected areas within the sanctuary.
const allHabitats = [...forestHabitats, ...savannahHabitats];

/* Task 3: Update Conservation Status */
const rhinoStatus = {
    population: 500,
    status: "Endangered"
};
// TODO: You are given an object representing an animal's conservation status. Use the spread operator to update this status with new information, such as an increase in population or a change in habitat.
const updatedRhinoStatus = {
    ...rhinoStatus,
    population: 550,
    status: "Vulnerable"
};

/* Task 4: Catalog Genetic Diversity */
const lionProfile = {
    name: "Leo",
    age: 5,
    species: "Lion"
};
// TODO: Duplicate an animal profile object using a shallow copy. Add genetic diversity information using the `genetics` property to this copy. Observe and explain how changes to nested properties affect both the original and the copied object.
const lionProfileUpdate = {
    ...lionProfile,
    genetics: "High"
};
/*
 * Observations:
 * TODO: Explain here.
 */
// Since I'm creating a shallow copy of the lionProfile object, the changes made to the lionProfileUpdate object do not affect the original lionProfile object. The genetics property is added only to the copied object, leaving the original unchanged.

/* Task 5: Analyze Ecosystem Health */
const ecosystemHealth = {
    waterQuality: "Good",
    foodSupply: {
        herbivores: "Abundant",
        carnivores: "Sufficient"
    }
};
// TODO: You are given an object with a nested structure detailing the ecosystem's health, including water quality and food supply. Perform a shallow copy and modify a nested property. Observe and explain how changes to nested properties affect both the original and the copied object.
const ecosystemHealthUpdate = {
    ...ecosystemHealth,
    foodSupply: {
        herbivores: "Scarce",
        carnivores: "Abundant"
    }
};

/*
 * Observations:
 * TODO: Explain here.
 */
// When performing a shallow copy of the ecosystemHealth object, the nested foodSupply object is also copied. Therefore, modifying the herbivores property in the copied object does not affect the original ecosystemHealth object. The original foodSupply remains unchanged in the original object.

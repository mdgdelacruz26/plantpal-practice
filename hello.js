console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];

console.log("My plants:");

plants.forEach((plant, index) => {
    console.log(`${index + 1}. ${plant}`);
});


const readings = [
    { name: "Monstera", moisture: 22 },
    { name: "Snake Plant", moisture: 15 },
    { name: "Pothos", moisture: 64 },
    { name: "Aloe Vera", moisture: 10 },
    { name: "Peace Lily", moisture: 29 },
    { name: "ZZ Plant", moisture: 30 },
];

// Plants with moisture below 30 need water.
// A plant with exactly 30 moisture does not need water
// because the condition only selects values below 30.
function needsWater(list) {
    return list.filter((p) => p.moisture < 30);
}

console.log(
    "Water these:",
    needsWater(readings).map((p) => p.name)
);

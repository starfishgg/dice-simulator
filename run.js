const { rollDice, computeStats } = require("./rng");

// Read CLI arguments for number of rolls and sides, with defaults
const count = parseInt(process.argv[2]) || 10000;
const sides = parseInt(process.argv[3]) || 6;

// Run simulation
const { rolls, total } = rollDice(count, sides);

// Compute statistics from results
const stats = computeStats(rolls, sides);

// Build output object
const output = {
	input: { rollsRequested: count,	sides},
	result: { total },
	statistics: stats
};

// Print JSON
console.log(JSON.stringify(output, null, 2));

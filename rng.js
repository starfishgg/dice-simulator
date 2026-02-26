/**
 * Mass Dice Rolling Simulator
 * ---------------------------
 * High-quality dice simulation using cryptographically secure randomness.
 *
 * Goals:
 * - Statistically fair results
 * - Scalable mass rolling
 * - Clear, maintainable, well-documented code
 *
 * Author: Ben Scott
 * Created: 2026
*/




/**
 * Generates a cryptographically strong random integer in a given range.
 *
 * Why this exists:
 * - Math.random () is pseudo-random and not ideal for fairness-sensitive simulations.
 * - crypo.getRandomValues() provides higher-quality randomness from the OS.
 *
 * @param {number} min - Inclusive lower bound of the range.
 * @param {number} max - Inclusive upper bound of the range.
 * @returns {number} Random integer between min and max.
*/

// This should be a much stronger RNG generator than by just using random()
function secureRandomInt(min, max) {
	if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
		throw new Error(`secureRandomInt: invalid range (${min}, ${max})`);
	}

	const range = (max - min) + 1;
	let randomValue;

	// Browser environment
	if (typeof window !== "undefined" && window.crypto) {
		const buffer = new Uint32Array(1);
		window.crypto.getRandomValues(buffer);
		randomValue = buffer[0];
	}
	// Node.js environment
	else {
		const crypto = require("crypto");
		randomValue = crypto.randomBytes(4).readUInt32BE(0);
	}

	// Uint32 modulo range -> integer between 0 and range-1
	return min + (randomValue % range);
}




/**
 * Rolls a single die with a specified number of sides. If no sides are specified: default to 6.
 *
 * @param {number} sides - Number of faces on the die (e.g., 6 for a standard D6).
 * @returns {number} Result of the roll.
*/
function rollDie(sides = 6) {
	return secureRandomInt(1, sides);
}




/**
 * Rolls multiple dice and retuns all results plus the total.
 *
 * Example: rollDice(3, 6) -> roll three 6-sided dice
 *
 * @param {number} count - How many dice to roll.
 * @param {number} sides - Number of sides per dice.
 * @returns {{ rolls: number[], total: number }}
*/
function rollDice(count = 1, sides = 6) {
	if (!Number.isInteger(count) || !Number.isInteger(sides)) {
		throw new Error(`rollDice: invalid count/sides (${count}, ${sides})`);
	}

	const rolls = [];

	for (let i = 0; i < count; i++) {
		// call the rollDie function and push the result into the rolls array
		rolls.push(rollDie(sides));
	}

	const total = rolls.reduce((sum, value) => sum + value, 0);
	return { rolls, total };
}




/** 
 * Computes statistics for each side
 * 
 * @param {number[]} rolls - Array of individual die rolls.
 * @param {number} sides - Number of sides on the die.
 * @returns {{ side: number, count: number, percent: string }[]} Array of stats for each side.
 * 
*/
function computeStats(rolls, sides) {
	const counts = Array(sides).fill(0);

	for (const roll of rolls) {
		counts[roll - 1]++; // roll is 1-based, array is 0-based
	}

	const stats = counts.map((count, i) => ({
		side: i + 1,
		count,
		percent: ((count / rolls.length) * 100).toFixed(2)
	}));
	
	return stats;
}




/**
 * Reads inputs, rums simulation, and outputs JSON
 * 
 * @param {number} inCount 
 * @param {number} inSides 
 */
function runSimulation() {

	// Convert inputs to integers 'just in case' they are strings (even though we already dealing with that in the input)
    const count = parseInt(document.getElementById("rolls").value, 10) || 1;
    const sides = parseInt(document.getElementById("sides").value, 10) || 6;

	// Roll the dice and get the results
	const result = rollDice(count, sides);

	// Compute statistics for the rolls
	const stats = computeStats(result.rolls, sides);

	// Build full output object
	const outputData = {
		input: {rolls: count, sides: sides},
		result: result,
		statistics: stats
	};
	
	// Convert the returned object to JSON string
	// null -> no replacer fuinction
	// 2 -> indentation of 2 spaces
	const jsonOutput = JSON.stringify(outputData, null, 2);
	const outputElement = document.getElementById("output");
	outputElement.textContent = jsonOutput;
}




// Allow Node.js compatibility by exporting functions if module.exports is available
if (typeof module !== "undefined") {
	module.exports = {
		secureRandomInt,
		rollDie,
		rollDice,
		computeStats,
	};
}




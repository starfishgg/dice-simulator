# Dice Simulator

A simple, high-quality dice rolling simulator with statistics.

This project allows you to simulate rolling one or more dice, compute totals, calculate statistics, and visualize results with a text-based histogram. Works via Node.js CLI.

---

## Features

- Roll any number of dice with any number of sides
- Computes total sum and average (mean) roll
- Shows statistics for each side (count and percentage)
- Text-based histogram to visualize distribution
- Chi-squared goodness-of-fit check for fairness

---

## Installation

1. Clone the repo:

2. Either run the index.html file to see the web based version, or

node run.js <number_of_rolls> <sides_per_die>

---

## Output

The program outputs JSON with:

- input: number of rolls requested and sides
- result: total of all dice
- statistics: count and percentage per side

---

## ToDo

- mean: average roll
- expectedCount: expected count per side
- chiSquared: chi-squared test value
- histogram: text-based visualization of distribution

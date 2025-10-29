// scripts/main.js
const fs = require('fs');
const path = require('path');

// Step 1: Read JSON File
function readJSON(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

// Step 2: Decode roots to base-10
function decodeValue(base, value) {
  return parseInt(value, parseInt(base)); // convert value from given base to decimal
}

// Step 3: Lagrange Interpolation — compute constant term (c)
function lagrangeConstant(points) {
  let c = 0;
  for (let i = 0; i < points.length; i++) {
    let xi = points[i].x;
    let yi = points[i].y;
    let term = yi;

    for (let j = 0; j < points.length; j++) {
      if (i !== j) {
        term *= (0 - points[j].x) / (xi - points[j].x);
      }
    }
    c += term;
  }
  return c;
}

// Step 4: Main driver function
function solvePolynomial(fileName) {
  const filePath = path.join(__dirname, '../data', fileName);
  const data = readJSON(filePath);

  const n = data.keys.n;
  const k = data.keys.k;

  console.log(`\nSolving for ${fileName} → n=${n}, k=${k}`);

  // Convert entries to usable (x, y)
  const points = [];
  Object.keys(data).forEach(key => {
    if (key !== 'keys') {
      const base = data[key].base;
      const value = data[key].value;
      const decoded = decodeValue(base, value);
      points.push({ x: parseInt(key), y: decoded });
    }
  });

  // Use first k points (as k = m + 1)
  const selectedPoints = points.slice(0, k);

  // Compute constant term
  const constant = lagrangeConstant(selectedPoints);

  console.log("Constant term (c) =", constant);
}

// Export to use in case1.js and case2.js
module.exports = { solvePolynomial };

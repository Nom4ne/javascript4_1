const express = require("express");
const app = express();
const PORT = 3000;

app.get("/math/circle/:r", (req, res) => {
  const r = parseFloat(req.params.r);

  // Walidacja
  if (isNaN(r) || r <= 0) {
    return res.status(400).json({ error: "Promień musi być liczbą dodatnią." });
  }

  const area = Math.PI * r * r;
  const circumference = 2 * Math.PI * r;

  res.json({
    area: area.toFixed(2),
    circumference: circumference.toFixed(2),
  });
});

app.get("/math/rectangle/:width/:height", (req, res) => {
  const width = parseFloat(req.params.width);
  const height = parseFloat(req.params.height);

  // Walidacja
  if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
    return res
      .status(400)
      .json({ error: "Wymiary muszą być dodatnimi liczbami." });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  res.json({
    area: area,
    perimeter: perimeter,
  });
});

app.get("/math/power/:base/:exponent", (req, res) => {
  const base = parseFloat(req.params.base);
  const exponent = parseFloat(req.params.exponent);

  if (isNaN(base) || isNaN(exponent)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const result = Math.pow(base, exponent);

  if (req.query.root === "true") {
    const rootValue = Math.sqrt(base);
    return res.json({
      result: result,
      root: rootValue,
    });
  }

  res.json({
    result: result,
  });
});

app.get("/math/isprime/:n", (req, res) => {
  const n = parseInt(req.params.n);

  if (isNaN(n) || n < 1) {
    return res.status(400).json({ error: "Invalid input" });
  }

  function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  res.json({
    number: n,
    isPrime: isPrime(n),
  });
});

app.get("/math/gcdlcm/:a/:b", (req, res) => {
  const a = parseInt(req.params.a);
  const b = parseInt(req.params.b);

  if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
    return res.status(400).json({ error: "Invalid input" });
  }

  function gcd(x, y) {
    while (y !== 0) {
      const temp = y;
      y = x % y;
      x = temp;
    }
    return x;
  }

  const nwd = gcd(a, b);
  const nww = (a * b) / nwd;

  res.json({
    gcd: nwd,
    lcm: nww,
  });
});

app.get("/math/average", (req, res) => {
  const numsParam = req.query.nums;

  if (!numsParam) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const nums = numsParam.split(",").map(Number);

  if (nums.some(isNaN) || nums.length === 0) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const arithmetic = (
    nums.reduce((sum, n) => sum + n, 0) / nums.length
  ).toFixed(2);

  const product = nums.reduce((p, n) => p * n, 1);
  const geometric = Math.pow(product, 1 / nums.length).toFixed(2);

  const harmonic = (
    nums.length / nums.reduce((sum, n) => sum + 1 / n, 0)
  ).toFixed(2);

  res.json({
    arithmetic: arithmetic,
    geometric: geometric,
    harmonic: harmonic,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// start the server
app.listen(5000, "0.0.0.0", () => {
  console.log("Server started on port 5000");
});

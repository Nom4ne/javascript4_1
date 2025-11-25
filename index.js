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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// start the server
app.listen(5000, "0.0.0.0", () => {
  console.log("Server started on port 5000");
});

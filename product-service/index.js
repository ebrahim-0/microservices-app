const express = require("express");
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4003;

app.get("/list", (req, res) => {
  res.json([
    { id: 1, name: "iPhone 15" },
    { id: 2, name: "MacBook Pro" },
    { id: 3, name: "iPad Pro" },
    { id: 4, name: "Apple Watch" },
    { id: 5, name: "AirPods" },
    { id: 6, name: "Apple TV" },
    { id: 7, name: "Apple Music" },
    { id: 8, name: "Apple News" },
    { id: 9, name: "Apple Books" },
    { id: 10, name: "Apple Podcasts" },
    { id: 11, name: "Apple Arcade" },
    { id: 12, name: "Apple Card" },
  ]);
});

app.listen(PORT, () => {
  console.log(`Product Service running on ${PORT}`);
});

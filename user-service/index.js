const express = require("express");
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4002;

app.get("/profile", (req, res) => {
  res.json({ message: "User Service: Profile data" });
});

app.listen(PORT, () => {
  console.log(`User Service running on ${PORT}`);
});

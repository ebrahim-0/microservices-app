const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 4001;

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // logic

  if (email === "test@test.com" && password === "123456") {
    res.json({ message: "Logged in", email, password });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

app.listen(PORT, () => console.log(`Auth service running on ${PORT}`));

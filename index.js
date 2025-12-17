const express = require("express");
const app = express();

app.use(express.json());

let users = [];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome");
});

// CREATE user
app.post("/users", (req, res) => {
  const user = req.body;

  users.push(user);

  res.status(201).json({
    message: "User added successfully",
    data: user
  });
});

// READ all users
app.get("/users", (req, res) => {
  res.json(users);
});

// UPDATE user
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  users[index] = {
    ...users[index],
    ...req.body
  };

  res.json({
    message: "User updated successfully",
    data: users[index]
  });
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  const deletedUser = users.splice(index, 1);

  res.json({
    message: "User deleted successfully",
    data: deletedUser[0]
  });
});

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
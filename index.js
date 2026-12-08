const express = require("express");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const userPath = path.resolve("./users.json");
const usersData = fs.readFileSync(userPath, "utf-8");
const users = JSON.parse(usersData);

const port = 3000;
const app = express();

app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/user", (req, res) => {
  res.status(200).json({
    data: users,
  });
});

app.get("/user/getByName", (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Name is required",
    });
  }

  const usersFound = users.filter((user) =>
    user.name.toLowerCase().includes(name.toLowerCase()),
  );
  if (usersFound.length === 0) {
    return res.status(404).json({
      status: "fail",
      message: "user not found",
    });
  }

  return res.status(200).json({
    data: usersFound,
  });
});
app.get("/user/filter", (req, res) => {
  const { minAge } = req.query;

  if (!minAge) {
    return res.status(400).json({
      status: "fail",
      message: "minAge is required",
    });
  }

  const usersFound = users.filter((user) => user.age > minAge);

  if (usersFound.length == 0) {
    return res.status(404).json({
      status: "fail",
      message: "user not found",
    });
  }

  return res.status(200).json({
    data: usersFound,
  });
});

app.delete("/user/:id", (req, res) => {
  const { id } = req.params;

  const user = users.find((user) => String(user.id) === id);

  if (!user) {
    return res.status(404).json({
      status: "fail",
      message: "User not found",
    });
  }

  const restUsers = users.filter((user) => String(user.id) !== id);

  fs.writeFile(userPath, JSON.stringify(restUsers, null, 2), (err) => {
    if (err) {
      return res.status(500).json({
        status: "fail",
        message: "Failed to delete user",
      });
    }

    res.status(200).json({
      status: "success",
      message: "User Deleted Successfully",
    });
  });
});

app.post("/user", (req, res) => {
  const { name, email, age } = req.body;
  if (!name || !email || !age) {
    return res.status(400).json({
      status: "fail",
      message: "name, email, age all required",
    });
  }

  const userExist = users.find((user) => user.email === email);

  if (userExist) {
    return res.status(400).json({
      status: "fail",
      message: "email Already exist",
    });
  }

  const id = crypto.randomUUID();

  users.push({
    id,
    name,
    email,
    age,
  });

  fs.writeFile(
    userPath,
    JSON.stringify(users),
    (err) => err && console.error(err),
  );

  res.status(201).json({
    status: "success",
    message: "User Added Successfully",
  });
});
app.patch("/user/:id", (req, res) => {
  const { name, email, age } = req.body;
  const { id } = req.params;

  if (name === undefined && email === undefined && age === undefined) {
    return res.status(400).json({
      status: "fail",
      message: "at least one Property for update",
    });
  }

  const user = users.find((user) => user.id == id);

  if (!user) {
    return res.status(400).json({
      status: "fail",
      message: "User not exist",
    });
  }

  user.name = name || user.name;
  user.email = email || user.email;
  if (age !== undefined) user.age = age;

  fs.writeFile(
    userPath,
    JSON.stringify(users),
    (err) => err && console.error(err),
  );

  res.status(201).json({
    status: "success",
    message: "User Update Successfully",
  });
});
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((user) => user.id == id);

  if (!user) {
    return res.status(400).json({
      status: "fail",
      message: "user not exist",
    });
  }

  res.status(200).json({
    data: user,
  });
});

// Not Found Middleware
app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: "Route not found",
  });
});

// Error Middleware
app.use((error, req, res, next) => {
  res.status(500).json({
    status: "fail",
    errorMessage: error.message,
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

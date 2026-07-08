const express = require("express");
const cors = require("cors");
const { AppDataSource } = require("./data-source");
const User = require("./entity/User");

const app = express();

app.use(express.json());
app.use(cors());   

AppDataSource.initialize()
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("DB error:", err));

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userRepo = AppDataSource.getRepository(User);

    const newUser = userRepo.create({ name, email, password });
    await userRepo.save(newUser);

    res.json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const userRepo = AppDataSource.getRepository(User);

    const user = await userRepo.findOneBy({ email });
    if (!user) return res.status(404).json({ error: "User not found" });
    if (user.password !== password) return res.status(401).json({ error: "Invalid password" });

    res.json({ id: user.id, name: user.name, email: user.email });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/users", async (req, res) => {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const users = await userRepo.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/users/:id", async (req, res) => {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const id = parseInt(req.params.id);

    const user = await userRepo.findOneBy({ id });
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/users/:id", async (req, res) => {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const id = parseInt(req.params.id);

    let user = await userRepo.findOneBy({ id });
    if (!user) return res.status(404).json({ error: "User not found" });

    userRepo.merge(user, req.body); // merge new fields
    await userRepo.save(user);

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const id = parseInt(req.params.id);

    const user = await userRepo.findOneBy({ id });
    if (!user) return res.status(404).json({ error: "User not found" });

    await userRepo.remove(user);
    res.json({ message: `User with id ${id} deleted successfully` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});




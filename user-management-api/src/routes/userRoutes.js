const express = require("express");
const { AppDataSource } = require("../data-source");
const User = require("../entity/User");
const router = express.Router();
const userRepo = () => AppDataSource.getRepository("User");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = userRepo().create({ name, email, password });
    await userRepo().save(user);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await userRepo().findOneBy({ email, password });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  res.json({ message: "Login successful", user });
});

router.get("/users", async (_, res) => {
  const users = await userRepo().find();
  res.json(users);
});

router.get("/users/:id", async (req, res) => {
  const user = await userRepo().findOneBy({ id: Number(req.params.id) });
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

router.put("/users/:id", async (req, res) => {
  const user = await userRepo().findOneBy({ id: Number(req.params.id) });
  if (!user) return res.status(404).json({ message: "User not found" });
  userRepo().merge(user, req.body);
  await userRepo().save(user);
  res.json(user);
});

router.delete("/users/:id", async (req, res) => {
  const result = await userRepo().delete(req.params.id);
  res.json(result);
});

module.exports = router;

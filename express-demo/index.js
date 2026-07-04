// const express = require('express');
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello world</h1>");
});

app.get("/student", (req, res) => {
  res.json({ name: "abc", age: 20, city: "xyz" });
});

app.get("/profile", (req, res) => {
  res.status(200).send("this is a profile page");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
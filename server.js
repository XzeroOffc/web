//server.js

const express = require("express");
const fs = require("fs");
const app = express();

app.get("/products", (req,res)=>{
  const data = JSON.parse(fs.readFileSync("products.json"));
  res.json(data);
});

app.listen(3000, ()=>{
  console.log("API aktif http://localhost:3000/products");
});
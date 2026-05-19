const express = require("express");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");

const URL = require(".//models/url");

const app = express();
const port = 8001;

connectToMongoDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("Mongodb connected"),
);

app.use(express.json());

app.use("/url", urlRoute);

app.use("/", urlRoute);


app.listen(port, () => console.log("Server has been started"));

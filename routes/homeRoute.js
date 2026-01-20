import express from "express";

const homeRoute = express();

homeRoute.get("/", (req, res) => {
  res.sendFile("../register.html");
});

export default homeRoute;

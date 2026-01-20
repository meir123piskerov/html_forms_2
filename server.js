import express from "express";
import registerRoute from "./routes/registerRoute.js";
import users from "./routes/usersRoute.js";
import homeRoute from "./routes/homeRoute.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", homeRoute);
app.use("/register", registerRoute);
app.use("/users", users);

app.listen(3000, () => {
  console.log("server running");
});

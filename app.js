//External module
const express = require("express");
require("dotenv").config();

//local module
const { hostRouter } = require("./routers/hostRouter");
const { err } = require("./controllers/error");
const { storeRouter } = require("./routers/storeRouter");
const { mongoConnect } = require("./utils/database.utils");

const app = express();

//using ejs
app.set("view engine", "ejs");
app.set("views", "views");

//add url
app.use(express.urlencoded({ extended: false }));

app.use(storeRouter);
app.use("/host", hostRouter);
app.use(express.static("public"));

app.use(err);

//create server
const PORT = process.env.PORT || 3000;

mongoConnect(() => {
  app.listen(PORT, () => {
    console.log(`your port is running on http://localhost:${PORT}`);
  });
});

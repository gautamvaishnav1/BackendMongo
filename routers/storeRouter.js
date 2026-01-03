//external module
const express = require("express");
const {
  getBooking,
  getHome,
  getFavorites,
  getIndex,
  getID,
  postFavorites,
  removeFavHome,
} = require("../controllers/storeController");

const storeRouter = express.Router();

storeRouter.get("/", getHome);
storeRouter.get("/booking", getBooking);
storeRouter.get("/favorites", getFavorites);
storeRouter.post("/favorites", postFavorites);

storeRouter.get("/index", getIndex);
storeRouter.get("/home/:homeId", getID);
storeRouter.post("/favorite/delete/:homeId", removeFavHome);

exports.storeRouter = storeRouter;

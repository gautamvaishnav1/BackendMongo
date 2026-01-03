//external module
const express = require("express");

//local module
const {
  registerAddHome,
  postHome,
  getHostHomeList,
  getEditHome,
  postEditHome,
  postDeleteHome,
} = require("../controllers/hostController");

const hostRouter = express.Router();

hostRouter.get("/register", registerAddHome);
hostRouter.post("/register", postHome);
hostRouter.get("/home-list", getHostHomeList);
hostRouter.post("/edit-home", postEditHome);
hostRouter.get("/edit-home/:homeId", getEditHome);
hostRouter.post("/delete-home/:homeId", postDeleteHome);
exports.hostRouter = hostRouter;

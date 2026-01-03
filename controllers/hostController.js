const Home = require("../models/homes");

//it is create a home form
exports.registerAddHome = (req, res) => {
  res.render("./host/editHome", {
    currPage: "addHome",
    pageTitle: "addHome",
    editing: false,
  });
};

//to edit a home
exports.getEditHome = (req, res) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";
  Home.homeFind(homeId)
    .then((home) => {
      if (!home) {
        return res.redirect("/host/home-list");
      }
      res.render("./host/editHome", {
        currPage: "hostHomeList",
        pageTitle: "editHome",
        editing: editing,
        home: home,
      });
    })
    .catch(function (err) {
      console.log(err);
    });
};

//to handle a host's home
exports.postHome = (req, res) => {
  const { houseName, location, charge, rating, image } = req.body;
  const home = new Home(houseName, location, charge, rating, image);
  home
    .save()
    .then(() => {
      return res.redirect("/host/home-list");
    })
    .catch(() => {
      return res.redirect("/host/home-list");
    });
};

//to handle all home list
exports.getHostHomeList = (req, res) => {
  Home.fetchAll().then((registerHomes) => {
    res.render("./host/hostHomeList", {
      currPage: "hostHomeList",
      pageTitle: "home-list",
      registerHomes: registerHomes,
    });
  });
};

//handle to edit home
exports.postEditHome = (req, res) => {
  const { id, houseName, location, charge, rating, image } = req.body;
  const home = new Home(houseName, location, charge, rating, image, id);
  home.save();
  res.redirect("/host/home-list");
};

//request a delete Home
exports.postDeleteHome = (req, res) => {
  const id = req.body.deleteHome;
  Home.deleteHome(id)
    .then(() => {
      res.redirect("/host/home-list");
    })
    .catch((err) => {
      res.redirect("/host/home-list");
    });
};

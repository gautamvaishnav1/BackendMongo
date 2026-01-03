const favoriteHome = require("../models/favorite");
const Home = require("../models/homes");

exports.getHome = (req, res) => {
  Home.fetchAll()
    .then((registerHomes) =>
      res.render("./store/Home", {
        currPage: "home",
        pageTitle: "home",
        registerHomes: registerHomes,
      })
    )
    .catch((err) => {
      res.redirect("/");
    });
};

exports.getBooking = (req, res) => {
  Home.fetchAll()
    .then((registerHomes) => {
      res.render("store/booking", {
        currPage: "booking",
        pageTitle: "booking",
        registerHomes: registerHomes,
      });
    })
    .catch((err) => {
      console.log(err);
      res.redirect("/");
    });
};

exports.getIndex = (req, res) => {
  Home.fetchAll()
    .then((registerHomes) => {
      res.render("store/index", {
        currPage: "index",
        pageTitle: "index",
        registerHomes: registerHomes,
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.getID = (req, res) => {
  const homeId = req.params.homeId;
  Home.homeFind(homeId)
    .then((home) => {
      if (!home) {
        return res.redirect("/");
      } else {
        res.render("store/homeDetails", {
          currPage: "home" + homeId,
          pageTitle: "home" + homeId,
          home: home,
        });
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

//Favorites home Logic

exports.postFavorites = (req, res) => {
  const homeId = req.body.id;

  const fav = new favoriteHome(homeId);
  fav
    .save()
    .then(() => res.redirect("/favorites"))
    .catch((err) => {
      console.log(err);
      rs.redirect("/favorites");
    });
};

exports.getFavorites = (req, res) => {
  favoriteHome.getFav().then((favorites) => {
    favorites = favorites.map((fav) => fav.homeId.toString());

    Home.fetchAll().then((registerHomes) => {
      const favoriteHomeDetail = registerHomes.filter((home) =>
        favorites.includes(home._id.toString())
      );

      res.render("store/favorite-list", {
        currPage: "favorites",
        pageTitle: "favorites",
        favorites: favoriteHomeDetail,
      });
    });
  });
};

exports.removeFavHome = (req, res) => {
  const homeId = req.body.removeFavorite;
  favoriteHome
    .deleteById(homeId)
    .then(() => {
      return res.redirect("/favorites");
    })
    .catch((err) => {
      console.log(err);
      return res.redirect("/favorites");
    });
};

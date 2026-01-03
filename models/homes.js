const { getDB } = require("../utils/database.utils");
const { ObjectId } = require("mongodb");

module.exports = class Home {
  constructor(houseName, location, charge, rating, image, id) {
    this.houseName = houseName;
    this.location = location;
    this.charge = charge;
    this.rating = rating;
    this.image = image;
    this._id = id ? new ObjectId(id) : null;
  }
  save() {
    const updateValue = {
      houseName: this.houseName,
      location: this.location,
      charge: this.charge,
      rating: this.rating,
      image: this.image,
    };
    const db = getDB();
    if (this._id) {
      //update Case
      return db.collection("homes").updateOne(
        { _id: new ObjectId(String(this._id)) },
        {
          $set: updateValue,
        }
      );
    } else {
      return db.collection("homes").insertOne(this);
    }
  }
  static fetchAll() {
    const db = getDB();
    return db
      .collection("homes")
      .find()
      .toArray()
      .then((homes) => {
        return homes;
      })
      .catch((err) => {
        console.log(err);
      });
  }

  static homeFind(homeId) {
    const db = getDB();
    return db
      .collection("homes")
      .find({ _id: new ObjectId(String(homeId)) })
      .next()
      .then((home) => {
        return home;
      })
      .catch((err) => {
        console.log(err, "error catch");
      });
  }
  static deleteHome(id) {
    const db = getDB();
    return db.collection("homes").deleteOne({ _id: new ObjectId(String(id)) });
  }
};

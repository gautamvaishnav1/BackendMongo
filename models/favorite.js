const { ObjectId } = require("mongodb");
const { getDB } = require("../utils/database.utils");

module.exports = class favoriteHome {
  constructor(homeId) {
    this.homeId = new ObjectId(homeId);
  }

  async save() {
    const db = getDB();
    const isExistID = await db
      .collection("favoriteHomes")
      .findOne({ homeId: this.homeId });
    if (isExistID) {
      return null;
    } else {
      return db.collection("favoriteHomes").insertOne(this);
    }
  }

  static getFav() {
    const db = getDB();
    return db.collection("favoriteHomes").find().toArray();
  }

  static deleteById(id) {
    const db = getDB();
    return db
      .collection("favoriteHomes")
      .deleteOne({ homeId: new ObjectId(String(id)) });
  }
};

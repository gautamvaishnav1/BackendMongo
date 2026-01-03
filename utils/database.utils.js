const mongodb = require("mongodb");

const MongoClient = mongodb.MongoClient;

const URL = process.env.MONGO_URL;

let _db;

const mongoConnect = (callBack) => {
  MongoClient.connect(URL)
    .then((client) => {
      callBack();
      _db = client.db("Airbnb");
    })
    .catch((err) => {
      console.log(err);
    });
};

const getDB = () => {
  if (!_db) {
    throw new error("mongo not connected");
  }
  return _db;
};

exports.getDB = getDB;
exports.mongoConnect = mongoConnect;

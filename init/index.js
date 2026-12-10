const listing = require("../models/listing.js");
const mongoose = require("mongoose");
const initData = require("./data.js");

const mongoURL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(mongoURL);
}

const initDB = async () => {
  await listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({ ...obj, owner: "6af4050d4ecc1fd7af0ee875", }));
  await listing.insertMany(initData.data);
  console.log("successfully insert data");
};

initDB();

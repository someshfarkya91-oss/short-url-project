const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
  shortId: {
    type: String,
    required: true,
    unique: true,
  },
  redirect: {
    type: String,
    required: true,
  },
  visitHistory: [{ timestamp: { type: Number } }],
  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"users",
  }
},
{ timestamps: true }
);

// Model name should be singular and capitalized by convention.
const Url = mongoose.model("Url", urlSchema);
module.exports = Url;

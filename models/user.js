const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
    email:{
    type:String,
    required:true,
    }
})

userSchema.plugin(passportLocalMongoose); //adds username and password field and some methods to userSchema hashing and salting password and other things

module.exports = mongoose.model("User",userSchema);
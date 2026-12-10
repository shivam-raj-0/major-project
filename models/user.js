const mongoose = require("mongoose");
const Schema = mongoose.Schema
const passportLocalmongoose = require("passport-local-mongoose").default

const userSchema = new Schema({
    email:{
        type: String,
        required:true
    }
})

userSchema.plugin(passportLocalmongoose)    // passportLocalmongoose   ये हमारे लिए automatic hashing , username , salting , hash password etc create कर देता है |
                                            //  इस लिए हमे username or password हमे scratch से नहीं करना परता है |

module.exports = mongoose.model("user", userSchema);
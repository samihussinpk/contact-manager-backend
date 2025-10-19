let mongoose = require("mongoose")
let schema = mongoose.Schema

let enquirySchema = new schema({
    firstName:{
        type: String,
        required:true
    },
    lastName:{
        type: String
    },
    phone:{
        type: Number,
        unique:true
    },
    title:{
        type:String
    }
})

let enquiryModel =mongoose.model('Enquiry',enquirySchema)
module.exports=enquiryModel  
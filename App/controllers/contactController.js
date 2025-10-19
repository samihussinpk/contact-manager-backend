const enquiryModel = require('../models/Enquiry');
let contactEnquiry = require('../models/Enquiry');
//.......start......to save data(psot)...................
let enquiryInsert = (req,res) =>{
    let {firstName,lastName,phone,title} = req.body

    let enquiry = new contactEnquiry({
        firstName,
        lastName,
        phone,
        title
    })
    enquiry.save().then(() =>{
        res.send({status:1, message:"Saved successfully!"})
    }).catch((err) =>{
        res.send({status:0, message:"Error while saving enquiry",error:err})

    })

}
//.......end......to save data(POST)........................


//........start...........to show data on UI(GET)..............
let enquiryList = async (req,res) =>{
    let enquiry = await enquiryModel.find();
    res.send({status:1, enquiryList:enquiry})
    res.send("View successfully")
} 

//........end...........to show data on UI(GET)..............

//...........start........to delete....(DELETE)..........
let enquiryDelete = async (req,res) =>{
    let deleteId = req.params.id
    let enquiry = await enquiryModel.deleteOne({_id:deleteId})
    res.send({status:1, message:"Enquiry deleted successfully",enquiry})
}
//...........end........to delete....(DELETE)..........

//..........start........to update..........(PUT)..........

// taking out id to update the row/entry
let singleRowEntry = async (req,res) =>{
    let rowId = req.params.id;
    let enquiry = await enquiryModel.findOne({_id:rowId})
    res.send({status:1, enquiry})
}

// it will update the value in database
let enquiryUpdate = async (req,res) =>{
    let enquiryId = req.params.id;
    let {firstName,lastName,phone,title} = req.body;
    let updateObj = {
        firstName,
        lastName,
        phone,
        title
    }
    let updateRes = await enquiryModel.updateOne({_id:enquiryId},updateObj)
    res.send({status:1, message:"Enquiry updated successfully"},updateRes)
} 

//..........end........to update..........(PUT)..........

module.exports = {enquiryInsert,enquiryList,enquiryDelete, singleRowEntry, enquiryUpdate}
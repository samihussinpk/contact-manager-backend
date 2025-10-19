let express = require("express");
const { enquiryInsert, enquiryList, enquiryDelete, singleRowEntry, enquiryUpdate } = require("../controllers/contactController");
let contactRouter = express.Router();

contactRouter.post('/insert',enquiryInsert)
contactRouter.get('/view',enquiryList)
contactRouter.delete('/delete/:id',enquiryDelete)
contactRouter.get('/singleRow/:id',singleRowEntry)
contactRouter.put('/update/:id',enquiryUpdate)

module.exports = contactRouter;
let express = require("express")
let mongoose =  require("mongoose");
const contactRouter = require("./App/routes/contactRoutes");
let cors = require('cors');
require('dotenv').config()
let app = express();

app.use(cors()); 
app.use(express.json()); // middleware


// routes
app.use('/api/website/contact',contactRouter);

//connecting to mongoDB 
mongoose.connect(process.env.DBURL).then(() =>{
    console.log("Connected to MongoDB ")
    app.listen(process.env.PORT || 3000, () =>{
        console.log(`App is running on Port:${process.env.PORT}`);
        
    })
}).catch((err) =>{
    console.log(err);
    
})
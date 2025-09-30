const mongoose = require("mongoose")

const Mongo_Uri = process.env.MONGO_URI

mongoose.connect(Mongo_Uri)
.then(()=> {
    console.log('MongoDB connected....')
}).catch((err)=>{
    console.log('MongoDB Connection Error :', err);

})
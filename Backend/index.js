
const express = require("express");
const app = express();
const dotenv = require("dotenv")
dotenv.config()

require('./Model/db')

app.use(express.json())

 // user routes
app.use("/api/v1/user", require("./Routes/userRoutes"))

// transection 
app.use("/api/v1/transections", require('./Routes/transectionRoutes') )
const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

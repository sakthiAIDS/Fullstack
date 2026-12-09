const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const authRoutes = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorhandlingmiddleware");
dotenv.config()
connectDB()
const userRoutes = require("./routes/userRoutes")
const donationRoutes = require("./routes/donationRoutes")
const app = express()
const allowedorigins = [
  "fullstack-fqnjwd9ux-sakthi-c3d4.vercel.app"  
]
const corsOptions = {
   origin : function(origin,callback){
    if(!origin){
      return callback(null,true)
    }
    if(allowedorigins.includes(origin)){
      callback(null,true);

    }
    else{
      callback(new Error ("Not allowed by CORS"))
    }
   },
   methods : ["GET", "POST", "PUT", "DELETE", "PATCH"],
   allwedHeader : ["content-type", "Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/donations", donationRoutes)
app.use(errorHandler)
app.listen(5000, () => {
  console.log("Server is running on port 5000")
})

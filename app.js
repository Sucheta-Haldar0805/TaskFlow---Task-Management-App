const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");


const taskRouter = require("./routes/taskRoutes.js");


const MONGO_URL = "mongodb://127.0.0.1:27017/task";

main() .then(() => {
    console.log("connected to DB");
})
.catch((err) => {
    console.log(err)
})
async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

app.get("/", (req,res) => {
    res.send("HI! I am a root");
});

app.use("/tasks" , taskRouter);


app.use ((err,req,res,next) => {
    let { statusCode = 500 , message = "Something went wrong!"} = err;
    res.status(statusCode).render("error.ejs",{ err});
});

app.listen(8080, () => {
    console.log("listening to port :8080");
});
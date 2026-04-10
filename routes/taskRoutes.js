const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Task = require("../models/task.js");

//Index Route
router.get("/", wrapAsync(async (req, res) => {
    let { search } = req.query;

    let allTasks;

    if (search && search.trim() !== "") {
        allTasks = await Task.find({
            title: { $regex: search, $options: "i" }
        });
    } else {
        allTasks = await Task.find({});
    }

    res.render("tasks/index.ejs", { allTasks, search });
}));

//New Route
router.get("/new" ,  (req,res) => {
    res.render("tasks/new.ejs");
});

//Show Route
router.get("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const task = await Task.findById(id);
    if(!task) {
        return res.redirect("/tasks");
    }
    res.render("tasks/show.ejs", { task });
}));

//Create Route 
router.post("/", wrapAsync(async (req, res) => {
    let task = req.body.task;

    if (!task || !task.title) {
        throw new ExpressError(400, "Task title is required");
    }

    if (task.dueDate) {
        task.dueDate = new Date(task.dueDate);
    }

    const newTask = new Task(task);
    await newTask.save();

    res.redirect("/tasks");
}));
//Edit Route
router.get("/:id/edit", wrapAsync(async (req,res) => {
    let { id } = req.params;
    const task = await Task.findById(id);
     if (!task) {
        return res.redirect("/tasks"); 
    }
     res.render("tasks/edit.ejs" , { task });
}));

//Update Route
router.put("/:id" ,wrapAsync(async(req,res) => {
     let {id} = req.params;
     await Task.findByIdAndUpdate( id , {...req.body.task});
     res.redirect(`/tasks/${id}`);
}));

//Delete Route
router.delete("/:id" , wrapAsync(async(req,res) => {
    let { id } = req.params;
     let deleted = await Task.findByIdAndDelete(id);
     res.redirect("/tasks");
}));

//Toggle
router.post("/:id/toggle", wrapAsync(async (req, res) => {
    let { id } = req.params;

    const task = await Task.findById(id);

    
    task.completed = !task.completed;

    await task.save();

    res.redirect("/tasks");
}));
module.exports = router;


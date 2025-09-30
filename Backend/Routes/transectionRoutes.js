const express = require("express");
const { addTransection, getAllTransection } = require("../Controller/transectionCtrl");

// router object
const router = express.Router();

//routes
// add transection post method

router.post('/add-transection', addTransection)

// get transection 

router.post('/get-transection', getAllTransection)

module.exports = router;
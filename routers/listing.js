const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const expressError = require("../utils/expressError.js")
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");
const listingController = require("../controller/listing.js");
const multer  = require('multer')// parsing forms data
const { storage } = require("../cloudConfig.js")
const upload = multer({ storage })// forms ke data se files ko nikalega and upload it in the new upload folder 

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn,upload.single("listing[image]"), validateListing, wrapAsync(listingController.createListing));

// Search route
router.get("/search", wrapAsync(listingController.index));

router.get("/new", isLoggedIn, listingController.renderNewForm);
    
//New Route
router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedIn, isOwner, upload.single("listing[image]"),validateListing, wrapAsync(listingController.updateListing))
    .delete(isLoggedIn, wrapAsync(listingController.destroyListing));

//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;

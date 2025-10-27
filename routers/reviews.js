const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn, isReviewOwner} = require("../middleware.js");
const reviewController = require("../controller/reviews.js");


// Post route for adding a review to a listing
router.post("/",isLoggedIn,validateReview, wrapAsync(reviewController.createReview));

// Delete Route
router.delete("/:reviewId",isLoggedIn,isReviewOwner, wrapAsync(reviewController.destroyReview));

module.exports = router;
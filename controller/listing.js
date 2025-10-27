const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
  let { category, search } = req.query;
  let filter = {};
  
  // If category is provided and it's not 'all', filter by category
  if (category && category !== 'all') {
    filter.category = category;
  }
  
  // If search query is provided, add search filters
  if (search && search.trim() !== '') {
    const searchRegex = new RegExp(search.trim(), 'i'); // Case-insensitive search
    filter.$or = [
      { title: searchRegex },
      { location: searchRegex },
      { country: searchRegex },
      { description: searchRegex }
    ];
  }
  
  const allListings = await Listing.find(filter);
  // Apply Cloudinary transformations for better performance on listing cards
  allListings.forEach(listing => {
    if (listing.image && listing.image.url) {
      listing.image.transformedUrl = listing.image.url.replace("/upload/", "/upload/h_320,w_300,c_fill/");
    }
  });
  res.render("listings/index.ejs", { 
    allListings, 
    selectedCategory: category || 'all',
    searchQuery: search || ''
  });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
}

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({path:"reviews",populate: {path:"author"},}).populate("owner");
  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }
  console.log(listing);
  res.render("listings/show.ejs", { listing });
}

module.exports.createListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  if(!req.body.listing){
    throw new expressError(400,"Send Valid data for listing")
  }
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = {url, filename};
  await newListing.save();
  req.flash("success","Successfully created a new listing")
  res.redirect("/listings");
}

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload/","/upload/w_250/")
  res.render("listings/edit.ejs", { listing,originalImageUrl });
}

module.exports.updateListing =async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if(typeof req.file !== "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url , filename};
    await listing.save();
  }
  req.flash("success", "Listing updated successfully!");
  res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", "Listing deleted successfully!");
  res.redirect("/listings");
}
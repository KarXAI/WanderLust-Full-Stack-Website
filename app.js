if(process.env.NODE_ENV != "production"){
  require("dotenv").config()
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const listingRouter = require("./routers/listing.js");
const reviewsRouter = require("./routers/reviews.js");
const userRouter = require("./routers/user.js");
const dbUrl = process.env.ATLASDB_URL;
const session = require("express-session");
const MongoStore  = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600
})

store.on("error", () => {
  console.log("ERROR in MONGO SESSION STORE", err);
});

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave:false,
  saveUninitialized:false,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true
  }
}

// app.get("/", (req, res) => {
//   res.send("Hi, I am root");
// });



app.use(session(sessionOptions));
app.use(flash())

app.use(passport.initialize());// initialising passport and used for authentication and login sessions
app.use(passport.session());// used for persistent login sessions and it works in conjunction with express-session
passport.use(new LocalStrategy(User.authenticate()));// localstrategy expects us to define how to authenticate a user  

passport.serializeUser(User.serializeUser()); // how to store user in session and later on retrieve it
passport.deserializeUser(User.deserializeUser());// how to get user from session and turn it into req.user

app.use((req,res,next)=>{
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currUser = req.user;
  next();
})

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews",reviewsRouter);
app.use("/",userRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  let { status = 500, message = 'Something went wrong' } = err;
  
  // Don't log 404 errors to console (they're expected)
  if (status !== 404) {
    console.error(err);
  }
  
  res.status(status).render('error', { err });
});

// 404 handler - must be after all other routes
app.use((req, res) => {
  res.status(404).render('error', { 
    err: { 
      message: 'Page Not Found',
      status: 404 
    } 
  });
});

app.listen(8080, () => {
  console.log("server is listening to port 8080");
});
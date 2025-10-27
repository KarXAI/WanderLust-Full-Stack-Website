# 🌍 WanderLust – Full Stack Travel Listing Website  
A full-stack travel web app built using **Node.js**, **Express**, **MongoDB**, **EJS**, and **Cloudinary**, inspired by Airbnb. Users can explore destinations, create listings, upload images, add reviews, and manage their own travel experiences. Designed with clean EJS templates and secure authentication.  

## 🚀 Live Demo  
🔗 **[WanderLust on Render](https://wanderlust-full-stack-website-eoaw.onrender.com)** *(Give it a few seconds if the Render server is sleeping ⏰)*  

## ✨ Features  
✅ Secure user authentication using **Passport.js** and sessions.  
✅ Create, edit, and delete travel listings.  
✅ Upload multiple images via **Multer** and **Cloudinary**.  
✅ Add, view, and manage user reviews.  
✅ Flash messages, input validation, and clean error handling.  
✅ Responsive **EJS templates** and modular routing.  
✅ Deployed seamlessly on **Render** using **MongoDB Atlas** for cloud data storage.  

## 🧠 Tech Stack  
**Frontend:** EJS, CSS, JavaScript  
**Backend:** Node.js, Express.js  
**Database:** MongoDB Atlas  
**Authentication:** Passport.js, Express-Session  
**File Uploads:** Cloudinary, Multer  
**Environment Config:** Dotenv  
**Deployment:** Render  

## ⚙️ Setup Instructions  
1️⃣ Clone the repository  
```bash
git clone https://github.com/KarXAI/WanderLust-Full-Stack-Website.git  
cd WanderLust-Full-Stack-Website

2️⃣ Install dependencies
npm install

3️⃣ Create a .env file in the root directory with:
CLOUDINARY_CLOUD_NAME=your_cloud_name  
CLOUDINARY_KEY=your_cloud_key  
CLOUDINARY_SECRET=your_cloud_secret  
MONGO_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/WanderLust?retryWrites=true&w=majority&tls=true  
SECRET=sessionsecret123  
PORT=8080

4️⃣ Start the development server
nodemon app.js
Then visit http://localhost:8080
to view the app locally.

📂 Folder Structure
WanderLust/
│ app.js
│ cloudConfig.js
│ middleware.js
│ package.json
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── controllers/
│   ├── listing.js
│   ├── reviews.js
│   └── user.js
├── routers/
│   ├── listing.js
│   ├── reviews.js
│   └── user.js
├── views/
│   ├── layouts/
│   ├── listings/
│   ├── user/
│   └── includes/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
└── utils/
    ├── expressError.js
    └── wrapAsync.js


<div align="center">
  <img src="https://cdn-icons-png.flaticon.com/512/3514/3514491.png" alt="ShopNest Logo" width="80" />
  <h1>ShopNest - Full-Stack MERN E-Commerce Platform</h1>
  <p>A professionally engineered, full-stack E-commerce platform built with React, Redux Toolkit, Node.js, Express, MongoDB, and Nodemailer.</p>
</div>

---

## 🌟 Key Features

- 🛍️ **7 Curated Categories (70 Products Total)**: Electronics, Furniture, Clothing, Home & Kitchen, Fitness & Outdoors, Kids, and Accessories.
- 🖼️ **Photorealistic Product Photography**: High-resolution studio product photos for all items in the catalog.
- 📧 **Real-Time Email OTP Verification**: Automated 6-digit OTP email authentication via Nodemailer (Gmail SMTP).
- 🛒 **Full Shopping Workflow**: Interactive Cart management with Redux Toolkit, Wishlist, Checkout, and Order tracking.
- 🔐 **JWT Authentication & Authorization**: Secure user registration, password reset, and role-based access control.
- ⚙️ **Unified Admin Dashboard**: Manage inventory, order statuses, and system settings.
- 💳 **Razorpay & Payment Gateways**: Integrated payment checkout workflow.
- ☁️ **Cloud Storage**: Cloudinary integration for secure image uploads via Multer.
- 👤 **Custom About Me Page**: Personalized profile showcase.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (`react-scripts`), Redux Toolkit, React Router DOM, Vanilla CSS tokens.
- **Backend**: Node.js, Express.js architecture, Middleware authentication (`authMiddleware.js`).
- **Database**: MongoDB (via Mongoose ODM).
- **Email Service**: Nodemailer (Gmail SMTP).
- **Media Hosting**: Cloudinary & static asset delivery.

---

## 🚀 Quick Start / Local Development Guide

### 1️⃣ Environment Setup
Copy `.env.example` to `.env` in the `backend/` directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/shopnest
JWT_SECRET=your_jwt_secret
GMAIL_USER=your_email@gmail.com
GMAIL_PASS=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 2️⃣ Install Dependencies
From the root workspace directory, install root, backend, and frontend dependencies:
```bash
npm run install-all
```

### 3️⃣ Seed Database (70 Products & Sample Orders)
Populate MongoDB with 70 products across 7 categories:
```bash
npm run seed
```
> **Seed Admin Credentials:** Email: `admin@shopnest.com` | Password: `password123`

### 4️⃣ Start Local Servers
Run backend (Port 5000) and frontend (Port 3001) concurrently:
```bash
npm run dev
```

---

## 📄 Postman API Documentation

This repository includes a pre-configured API collection file: **`ShopNest_Postman_Collection.json`**.
Import this file into Postman to test authentication, OTP verification, products API, and order endpoints.

---

## 👤 Author

Developed by **Niharika**
- **LinkedIn**: [Niharika](https://www.linkedin.com/in/niharika-340a34292/)
- **Instagram**: [@niharika_sh2305](https://www.instagram.com/niharika_sh2305/)
- **YouTube**: [@Niharikasharma-p8f](https://www.youtube.com/@Niharikasharma-p8f)
- **X (Twitter)**: [@Niharikaa_2305](https://x.com/Niharikaa_2305)

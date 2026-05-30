# 🌸 GlowCart — Premium Beauty E-commerce

A full-stack MERN ecommerce application for Australian cosmetics and beauty products.

![GlowCart](https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?w=800)

## 🚀 Live Demo
Coming soon — deploying to Vercel + Render

## ✨ Features

### 🛍️ Shopping
- Browse 20+ premium Australian beauty products
- Search by name or brand
- Filter by category (Skincare, Makeup, Fragrance, etc.)
- Sort by price (low to high / high to low)
- Product detail pages with ratings and skin type info
- Add to cart with quantity management

### 👤 Authentication
- User registration and login
- JWT token-based authentication
- Password hashing with bcryptjs
- Protected routes for authenticated users

### 🛒 Cart & Checkout
- Real-time cart with quantity controls
- Multi-step checkout (Shipping → Payment → Review)
- Order placement and confirmation
- Orders saved to MongoDB

### 🔬 Skin Advisor
- Dermatologist-level skin type recommendations
- Covers Oily, Dry, Sensitive, Combination, Normal skin
- Product recommendations per skin type
- Ingredients to avoid per skin type

### 📧 Contact System
- Contact form saves to MongoDB
- Real email notifications via EmailJS
- Admin can view all messages

### 🎨 Design
- Modern responsive UI
- Pink, white and dark theme
- Category navigation bar
- Professional footer with working links

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios
- Context API (Auth + Cart)
- EmailJS
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs
- dotenv
- CORS

## 📁 Project Structure


glowcart/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Navbar
│   │   ├── context/        # Auth & Cart Context
│   │   ├── pages/          # All pages
│   │   └── services/       # API calls
│   └── .env                # EmailJS keys
│
└── server/                 # Node.js Backend
├── controllers/        # Business logic
├── models/             # MongoDB schemas
├── routes/             # API routes
├── middleware/         # Auth middleware
├── data/               # Seed data
└── .env                # MongoDB & JWT keys

## ⚙️ Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- EmailJS account (for contact form)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/glowcart.git
cd glowcart
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `server/.env`:


## ⚙️ Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- EmailJS account (for contact form)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/glowcart.git
cd glowcart
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `server/.env`:

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users/register | Register user |
| POST | /api/users/login | Login user |
| GET | /api/users/profile | Get profile (protected) |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get single product |
| POST | /api/products | Create product (admin) |
| PUT | /api/products/:id | Update product (admin) |
| DELETE | /api/products/:id | Delete product (admin) |
| POST | /api/orders | Create order (protected) |
| GET | /api/orders/myorders | Get my orders (protected) |
| POST | /api/contact | Submit contact form |
| GET | /api/contact | Get all messages (admin) |

## 📸 Screenshots

### Homepage
![Homepage](screenshots/home.png)

### Products Page
![Products](screenshots/products.png)

### Skin Advisor
![Skin Advisor](screenshots/skin-advisor.png)

### Cart
![Cart](screenshots/cart.png)

## 🔮 Future Improvements
- [ ] Stripe payment integration
- [ ] Cloudinary image upload for products
- [ ] Admin dashboard with analytics
- [ ] Product reviews and ratings
- [ ] Email order confirmation
- [ ] Deploy to Vercel + Render
- [ ] PWA support

## 👨‍💻 Developer
Built by **Khaled Mahmud Sujon**
PhD Researcher at Monash University, Melbourne
🌸 Passionate about full-stack development

 
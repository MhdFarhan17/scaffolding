<div align="center">
  <img src="https://pjsuotdulrodtiddbawr.supabase.co/storage/v1/object/public/products/hero-bg.jpg" alt="ScaffoldPro Banner" width="100%" style="border-radius: 12px; margin-bottom: 20px;">
  
  # 🏗️ ScaffoldPro
  **Enterprise-Grade Scaffolding Rental & Management Platform**
  
  <p align="center">
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js" alt="Next.js" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" /></a>
    <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase" alt="Supabase" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" /></a>
  </p>
</div>

---

## 🌟 Overview

**ScaffoldPro** (CV. Scaffolding Makmur Djaya) is a modern, high-performance web application designed for scaffolding rental and distribution businesses. Built with a focus on stunning aesthetics, lightning-fast performance, and robust business management tools.

This platform bridges the gap between a professional customer-facing storefront and a powerful administrative backend, complete with real-time database synchronization and direct WhatsApp integration.

---

## ✨ Key Features

### 🛒 Frontend (Customer Facing)
- **Bilingual Support (ID/EN):** Seamless switching between Indonesian and English for broader market reach.
- **Premium Aesthetics:** Dark/Light mode support, fluid micro-animations (Framer Motion), and a highly polished UI.
- **Smart Catalog:** Dynamic product grids with categorized filtering.
- **Checkout-to-WhatsApp Flow:** Customers add items to a persistent cart and check out. The system automatically secures the order in the database and generates a formatted WhatsApp message.
- **Legal Portal:** Professional sidebar-navigation for Terms of Service, Privacy Policy, and Rental Agreements.

### 🔐 Backend (Admin Portal)
- **Secure Authentication:** JWT & Cookie-based middleware protection for the `/admin` routes.
- **Dashboard Analytics:** High-level overview of total orders, revenue, and pending requests.
- **Order Management:** Real-time table to view, filter, and update the status of incoming customer orders.
- **Dynamic Configuration:** Live synchronization of business settings (WhatsApp number, Address, Company Name) from the admin panel directly to the frontend storefront.

---

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Server Components)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Database:** [Supabase](https://supabase.com/) (PostgreSQL + Row Level Security)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) (Cart & Global Settings)
- **Icons & Animations:** [Lucide React](https://lucide.dev/) & [Framer Motion](https://www.framer.com/motion/)

---

## 🛠️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/MhdFarhan17/scaffolding.git
cd scaffolding
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory and add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_WHATSAPP_NUMBER=6281211900924
JWT_SECRET=your_super_secret_jwt_key
```

### 4. Database Setup
Run the provided SQL scripts in your Supabase SQL Editor to generate the necessary tables:
1. `setup.sql` (Creates `orders`, `order_items`, and `products` tables)
2. `settings_setup.sql` (Creates the global `settings` configuration table)

### 5. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application. 
Access the admin panel at [http://localhost:3000/id/admin/login](http://localhost:3000/id/admin/login).

---

## 📦 Database Schema Overview

- `products`: Stores scaffolding inventory, pricing, and stock.
- `orders`: Stores customer checkout data, order status, and total pricing.
- `order_items`: Maps products to specific orders (One-to-Many).
- `settings`: A single-row configuration table to dynamically control the storefront's contact info.

---

## 📄 License
This project is proprietary and confidential. Unauthorized copying of this file, via any medium, is strictly prohibited.

<p align="center">Built with ❤️ for CV. Scaffolding Makmur Djaya</p>

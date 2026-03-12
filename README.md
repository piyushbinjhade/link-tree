# Link Tree Clone

A modern, customizable link-in-bio page builder to consolidate all your social and professional links in one beautiful, easily accessible space. Built with Next.js, Tailwind CSS, Framer Motion, and MongoDB.

## 🚀 Features

- **Modern Tech Stack:** Built with Next.js 15 (App Router) and React 19.
- **Database Integrated:** Uses MongoDB to securely store user profiles and links.
- **Beautiful Animations:** Smooth, engaging UI transitions powered by Framer Motion.
- **Responsive Design:** Fully responsive and styled using the latest Tailwind CSS v4.
- **Interactive Notifications:** Stylish alerts and toasts via React Toastify.
- **Clean Architecture:** Scalable and maintainable server-side rendering and API routes.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **Frontend library:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Database:** [MongoDB](https://www.mongodb.com/)
- **Notifications:** [React Toastify](https://fkhadra.github.io/react-toastify/)

## ⚙️ Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed along with a package manager (`npm`, `yarn`, `pnpm`, or `bun`). You will also need a MongoDB database (e.g., MongoDB Atlas).

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/link-tree.git
   cd link-tree
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up Environment Variables:**
   Create a `.env.local` file in the root directory and add your MongoDB connection string and other secrets:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   # Add any other required environment variables here
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open the App:**
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the application in action.

## 📁 Project Structure

This project uses the Next.js `app` router paradigm. Key directories include:
- `app/` - React components, pages, and Next.js app routing.
- `lib/` - Utility functions, MongoDB connection logic, etc.
- `public/` - Static assets like images and icons.

# Full-Stack Personal Portfolio

A beautiful, modern, and dynamic personal portfolio website built with React, Node.js, Express, and Sequelize.

## Tech Stack
- **Frontend:** React.js + Vite, Vanilla CSS with Glassmorphism and CSS variables for a premium aesthetic.
- **Backend:** Node.js + Express.js.
- **Database:** SQLite (Default for local development) via Sequelize ORM.

## Local Setup

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Start the server (this will automatically create and seed the SQLite database):
   ```bash
   npm run dev
   ```
   *(This uses `nodemon` to automatically restart the backend when you make changes)*
   *The server will run on http://localhost:5000*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on http://localhost:5173*

## Using a Different Database (PostgreSQL / MySQL)

This project uses **Sequelize**, which supports PostgreSQL, MySQL, SQLite, and MariaDB out of the box.

To switch to **PostgreSQL** or **MySQL**:
1. In the `backend` folder, install the respective driver:
   - For PostgreSQL: `npm install pg pg-hstore`
   - For MySQL: `npm install mysql2`
2. Update `server.js` database configuration:
   ```javascript
   const sequelize = new Sequelize('database', 'username', 'password', {
     host: 'localhost',
     dialect: 'postgres' /* one of 'mysql' | 'postgres' | 'sqlite' */
   });
   ```

## Deployment Guide

### Deploying the Backend (Heroku or Render)
1. Commit your code to GitHub.
2. Create a new Web Service on **Render** (or Heroku).
3. Connect your repository and select the `backend` directory.
4. Set the build command to `npm install` and the start command to `node server.js`.
5. Set the necessary environment variables (e.g. `PORT`).
*(Note: If deploying to a serverless/ephemeral environment, you should switch from SQLite to a managed database like PostgreSQL on Supabase or MongoDB Atlas).*

### Deploying the Frontend (Vercel or Netlify)
1. Go to **Vercel** or **Netlify** and import your GitHub repository.
2. Select the `frontend` directory as the Root Directory.
3. The platform will automatically detect Vite and set the build command to `npm run build` and the output directory to `dist`.
4. Update `App.jsx` in the frontend to point the `fetch` API call to your deployed backend URL instead of `localhost:5000`.
5. Deploy!

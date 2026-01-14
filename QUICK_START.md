# Quick Start Guide

## Prerequisites
- Node.js (v18 or higher) - [Download](https://nodejs.org/)
- MongoDB (local installation or MongoDB Atlas account)

## Step-by-Step Setup

### 1. Install Dependencies

From the project root directory, run:
```bash
npm run install-all
```

This installs dependencies for:
- Root package (concurrently)
- Backend server
- Frontend client

### 2. Set Up MongoDB

**Option A: Local MongoDB**
- Make sure MongoDB is installed and running
- Default connection: `mongodb://localhost:27017/scalable-web-app`

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account and cluster
3. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/scalable-web-app`)

### 3. Configure Environment Variables

Create a file named `.env` in the `server/` directory with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scalable-web-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important:**
- Replace `MONGODB_URI` with your MongoDB connection string
- Change `JWT_SECRET` to a random, secure string (you can generate one online)

### 4. Start the Application

#### Option A: Run Both Servers Together (Recommended)
```bash
npm run dev
```

#### Option B: Run Separately (If Option A has issues)

**Terminal 1 - Backend:**
```bash
cd server
node index.js
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 5. Access the Application

- **Frontend**: Open http://localhost:3000 in your browser
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## First Time Usage

1. **Register**: Go to http://localhost:3000/register
   - Create a new account with name, email, and password

2. **Login**: Go to http://localhost:3000/login
   - Sign in with your credentials

3. **Dashboard**: After login, you'll be redirected to the dashboard
   - **Tasks Tab**: Create, edit, delete, and filter tasks
   - **Profile Tab**: View and edit your profile

## Troubleshooting

### Port 5000 Already in Use
If you see `EADDRINUSE: address already in use :::5000`:

**Windows:**
```bash
# Find the process
netstat -ano | findstr :5000

# Kill it (replace PID with the number from above)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find the process
lsof -ti:5000

# Kill it
kill -9 $(lsof -ti:5000)
```

Or change the port in `server/.env`:
```env
PORT=5001
```

### MongoDB Connection Error
- **Local MongoDB**: Make sure MongoDB service is running
  - Windows: Check Services panel
  - Mac: `brew services start mongodb-community`
  - Linux: `sudo systemctl start mongod`

- **MongoDB Atlas**: 
  - Check your connection string
  - Whitelist your IP address in Atlas dashboard
  - Verify username and password are correct

### Frontend Not Connecting to Backend
- Make sure backend is running on port 5000
- Check `client/next.config.js` has correct API URL
- Check browser console for CORS errors

### TypeScript Errors
- These are normal before installing dependencies
- Run `npm run install-all` first
- If errors persist, delete `node_modules` folders and reinstall

## Testing the API

### Using Postman
1. Import `postman_collection.json` into Postman
2. The collection includes all API endpoints
3. After logging in, the token is automatically saved

### Using Browser/curl
```bash
# Health check
curl http://localhost:5000/api/health

# Register (example)
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

## Project Structure

```
.
├── client/          # Next.js frontend (port 3000)
├── server/          # Express backend (port 5000)
├── README.md        # Full documentation
├── SETUP.md         # Detailed setup guide
└── API_DOCUMENTATION.md  # API reference
```

## Need Help?

- Check `README.md` for full documentation
- Check `API_DOCUMENTATION.md` for API details
- Check `SETUP.md` for detailed setup instructions


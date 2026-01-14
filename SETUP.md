# Quick Setup Guide

## Step 1: Install Dependencies

Run this command from the root directory:
```bash
npm run install-all
```

This will install dependencies for:
- Root package (concurrently for running both servers)
- Backend (server/)
- Frontend (client/)

## Step 2: Set Up Environment Variables

Create a `.env` file in the `server/` directory with the following content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scalable-web-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important Notes:**
- For local MongoDB: Use `mongodb://localhost:27017/scalable-web-app`
- For MongoDB Atlas: Replace with your connection string
- Change `JWT_SECRET` to a strong, random string in production
- Never commit the `.env` file to version control

## Step 3: Start MongoDB

### Option A: Local MongoDB
Make sure MongoDB is installed and running on your machine:
```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
# Start MongoDB service from Services panel
```

### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env` file

## Step 4: Run the Application

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

### Or Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## Step 5: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB is running: `mongosh` or `mongo`
- Check connection string in `.env`
- For Atlas: Whitelist your IP address

### Port Already in Use
- Change `PORT` in `.env` (backend)
- Change port in `client/package.json` scripts (frontend)

### TypeScript Errors
- These are normal before installing dependencies
- Run `npm run install-all` first
- If errors persist, delete `node_modules` and reinstall

### CORS Errors
- Ensure backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `client/next.config.js`

## Next Steps

1. Register a new account at http://localhost:3000/register
2. Login and explore the dashboard
3. Create, update, and delete tasks
4. Update your profile
5. Test the API using Postman (import `postman_collection.json`)


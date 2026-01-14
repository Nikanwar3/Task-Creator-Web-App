# Starting the Application

## Option 1: Run Both Together (Recommended)

```bash
npm run dev
```

## Option 2: Run Separately (If Option 1 has issues)

**Terminal 1 - Backend:**
```bash
npm run start:server
```

**Terminal 2 - Frontend:**
```bash
npm run start:client
```

## Option 3: Manual Start (If scripts have path issues)

**Terminal 1 - Backend:**
```bash
cd server
node index.js
# or with nodemon for auto-reload:
nodemon index.js
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

## Troubleshooting

### If you get path errors on Windows:
- Use Option 2 or Option 3 above
- Make sure MongoDB is running
- Check that `.env` file exists in `server/` directory

### Check if servers are running:
- Backend: http://localhost:5000/api/health
- Frontend: http://localhost:3000


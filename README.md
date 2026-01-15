# Scalable Web App with Authentication & Dashboard

A full-stack web application built with Next.js (frontend) and Node.js/Express (backend), featuring user authentication, profile management, and task CRUD operations.

## 🎥 Project Demo Video
▶️ Watch here: https://drive.google.com/file/d/1oFDN94riM4CEFYh380xGAV7qNd4LkRJW/view

This demo showcases:
- User signup & login with JWT authentication
- Protected dashboard access
- Profile fetch & update
- Task CRUD operations
- Search & filter functionality
- Logout & route protection
- Responsive UI across devices

## Features

### Frontend
- ✅ **Next.js 14** with TypeScript
- ✅ **TailwindCSS** for responsive, modern UI
- ✅ **Client-side form validation** with real-time error feedback
- ✅ **Protected routes** - Dashboard requires authentication
- ✅ **JWT token management** with secure cookie storage
- ✅ **Responsive design** - Works on mobile, tablet, and desktop

### Backend
- ✅ **Node.js/Express** RESTful API
- ✅ **MongoDB** with Mongoose ODM
- ✅ **JWT authentication** with secure token generation
- ✅ **bcrypt** password hashing
- ✅ **Express-validator** for server-side validation
- ✅ **CORS** enabled for frontend integration

### Dashboard Features
- ✅ **User Profile** - View and edit profile information
- ✅ **Tasks Management** - Full CRUD operations
- ✅ **Search & Filter** - Filter tasks by status, priority, and search text
- ✅ **Modern UI** - Clean, intuitive interface

## Project Structure

```
.
├── client/                 # Next.js frontend
│   ├── app/               # Next.js app directory
│   │   ├── dashboard/     # Dashboard page
│   │   ├── login/         # Login page
│   │   ├── register/      # Registration page
│   │   └── ...
│   ├── components/        # React components
│   ├── lib/              # API utilities and auth helpers
│   └── ...
├── server/                # Express backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   ├── utils/            # Utility functions
│   └── index.js          # Server entry point
├── API_DOCUMENTATION.md  # API documentation
├── postman_collection.json # Postman collection
└── README.md             # This file
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Nikanwar3/Task-Creator-Web-App.git
   cd Task-Creator-Web-App
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**

   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/scalable-web-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

   For MongoDB Atlas, use:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/scalable-web-app
   ```

4. **Start MongoDB**
   - Local: Make sure MongoDB is running on your machine
   - Atlas: Your connection string should be in the `.env` file

5. **Run the application**

   Development mode (runs both frontend and backend):
   ```bash
   npm run dev
   ```

   Or run separately:
   ```bash
   # Terminal 1 - Backend
   npm run server

   # Terminal 2 - Frontend
   npm run client
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## Usage

1. **Register a new account** at `/register`
2. **Login** at `/login`
3. **Access the dashboard** - You'll be redirected automatically after login
4. **Manage tasks** - Create, read, update, and delete tasks
5. **Update profile** - Edit your name, bio, and avatar

## API Testing

### Using Postman

1. Import the `postman_collection.json` file into Postman
2. The collection includes:
   - Authentication endpoints (register, login, logout)
   - Profile endpoints (get, update)
   - Tasks endpoints (CRUD operations)
3. After logging in, the token is automatically saved to the collection variable
4. All protected routes will use this token automatically

### Manual Testing

See `API_DOCUMENTATION.md` for detailed API documentation with request/response examples.

## Security Features

- ✅ **Password Hashing**: Passwords are hashed using bcrypt before storage
- ✅ **JWT Tokens**: Secure token-based authentication
- ✅ **Protected Routes**: Middleware validates tokens on protected endpoints
- ✅ **Input Validation**: Both client-side and server-side validation
- ✅ **CORS**: Configured for secure cross-origin requests
- ✅ **Error Handling**: Comprehensive error handling and validation

## Scaling Considerations

### Current Architecture

The application is structured with scalability in mind:

1. **Modular Backend**
   - Separated routes, models, middleware, and utilities
   - Easy to add new features and endpoints
   - Clear separation of concerns

2. **Component-Based Frontend**
   - Reusable React components
   - Centralized API management
   - Efficient state management

### Production Scaling Strategies

#### 1. **Database Scaling**
   - **MongoDB Sharding**: For horizontal scaling across multiple servers
   - **Read Replicas**: Distribute read operations across replica sets
   - **Indexing**: Already implemented on frequently queried fields (user, status, priority)
   - **Connection Pooling**: Use MongoDB connection pooling for better performance

#### 2. **Backend Scaling**
   - **Load Balancing**: Use Nginx or AWS ELB to distribute traffic across multiple Node.js instances
   - **Horizontal Scaling**: Deploy multiple backend instances behind a load balancer
   - **Caching**: Implement Redis for:
     - Session storage
     - Frequently accessed data (user profiles, task lists)
     - Rate limiting
   - **API Rate Limiting**: Implement rate limiting to prevent abuse
   - **Database Connection Pooling**: Optimize MongoDB connections

#### 3. **Frontend Scaling**
   - **CDN**: Serve static assets through a CDN (Vercel, CloudFront, etc.)
   - **Code Splitting**: Next.js automatically handles code splitting
   - **Image Optimization**: Use Next.js Image component for optimized images
   - **Server-Side Rendering**: Leverage Next.js SSR/SSG for better performance
   - **Caching**: Implement service workers for offline functionality

#### 4. **Infrastructure**
   - **Containerization**: Dockerize the application for consistent deployments
   - **Orchestration**: Use Kubernetes for container orchestration
   - **Microservices**: Split into microservices if needed (auth service, task service, etc.)
   - **Message Queue**: Use RabbitMQ or AWS SQS for async operations

#### 5. **Monitoring & Logging**
   - **Application Monitoring**: Implement tools like New Relic, Datadog, or Sentry
   - **Logging**: Centralized logging with ELK stack or CloudWatch
   - **Performance Monitoring**: Track API response times and database query performance
   - **Error Tracking**: Implement comprehensive error tracking

#### 6. **Security Enhancements**
   - **HTTPS**: Always use HTTPS in production
   - **Environment Variables**: Store secrets in secure vaults (AWS Secrets Manager, etc.)
   - **Rate Limiting**: Implement rate limiting per user/IP
   - **Input Sanitization**: Add additional input sanitization libraries
   - **Security Headers**: Implement security headers (Helmet.js)
   - **Token Refresh**: Implement refresh tokens for better security

#### 7. **Code Improvements for Scale**
   - **Pagination**: Implement pagination for task lists (currently loads all tasks)
   - **Lazy Loading**: Implement lazy loading for components
   - **Optimistic Updates**: Add optimistic UI updates for better UX
   - **WebSockets**: For real-time updates (if needed)
   - **Background Jobs**: Use job queues for heavy operations

### Recommended Production Setup

```
┌─────────────┐
│   CDN       │ (Static assets, images)
└─────────────┘
       │
┌─────────────┐
│ Load Balancer│ (Nginx/AWS ELB)
└─────────────┘
       │
   ┌───┴───┐
   │       │
┌──▼──┐ ┌──▼──┐
│App 1│ │App 2│ (Multiple Node.js instances)
└──┬──┘ └──┬──┘
   │       │
   └───┬───┘
       │
┌──────▼──────┐
│   MongoDB   │ (Replica Set)
└─────────────┘
       │
┌──────▼──────┐
│    Redis    │ (Caching & Sessions)
└─────────────┘
```

## Technologies Used

### Frontend
- Next.js 14
- React 18
- TypeScript
- TailwindCSS
- Axios
- js-cookie

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- express-validator
- CORS
- dotenv

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


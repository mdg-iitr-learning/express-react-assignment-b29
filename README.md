# Movie Puzzler
A full-stack movie guessing game built with React, Node.js , Express and MongoDB

Users can sign up, log in, enjoy the game and can even track their progress and compete with others

## Features

### Authentication
- User signup with secure password hashing
- User login with JWT authentication
- login using local storage
- Logout functionality

  ### Gameplay
  - Random movie puzzle generation
  - Answer validation
  - Difficulty filter
  - Hint unlocks after 3 unsuccesful attempts
  - Load next puzzle function available

  ### User Progress
  - Profile dashboard
  - Score tracking
  - SOlved puzzles history available
 
  ### Database
  - MongoDB Atlas
  - Puzzle data stored in database
  - User data stored securely
 
  ## Tech Stack

  ### Frontend
  - React
  - React Router
  - Axios
  - CSS

  ### Backend
  - Express.js
  - Node.js
  - MongoDB
  - JWT
  - bcrypt
  - dotenv
  - cors
  - Mongoose
 
## Why these dependencies were used

### Frontend
React Router - used for frontend navigation between pages, it enables navigation without full page reload and helps create separate routes for Login, Signup, Game, Profile, and Leaderboard
Axios - Used for communication between frontend and backend APIs, it simplifies HTTP requests, has easy error handling, has a cleaner syntax compared to fetch(), supports sending authentication headers

### Backend
Express.js - used to build the backend server and API routes
MongoDB - used as the application database
Mongoose - used for MongoDB object modeling - makes database interaction easier and provides schema validations
bcrypt - used for password hashing - as it improves security, even if database gets compromised actual passwords remain protected
JSON web token - used for authentication - avoids storing sessions on server
dotenv - used for environment variable management - it keeps sensitive information outside source code
cors - used to allow frontend-backend communication as they work on different ports

## API Endpoints

### Auth
- `POST /auth/signup`
- `POST /auth/login`
- `GET /auth/profile`

### Puzzle
- `GET /puzzle/random`
- `POST /puzzle/answer`
- `GET /puzzle/hint/:id`
- `GET /puzzle/leaderboard`

## Local Setup Instructions
1. clone the repo
2. install backend dependencies
   navigate to server folder and do npm install as it installs express, mongoose, bcrypt, jsonwebtoken, dotenv and cors
3. Create a '.env' file inside the server folder:
   '''env 
   MONGO_URI=
   JWT_SECRET=
   PORT=5000
   '''
4. Run backend server
5. Open a new terminal and install frontend dependencies in client folder
6. npm install installs react, react router and axios
7. run npm run dev
8. seed puzzle database by
   '''bash
   cd server
   node seed.js
   '''
   this inserts puzzle dataset into the database
    

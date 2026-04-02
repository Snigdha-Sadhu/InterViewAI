# InterviewAI

An AI-powered interview preparation platform that helps candidates practice role-specific questions, receive instant feedback, and track their progress through adaptive mock sessions.

---

## Features

### Practice Mode
- Select a target role and difficulty level (Easy / Medium / Hard)
- Receive AI-generated, role-specific interview questions
- Submit your answer and get instant evaluation
- Feedback includes score (out of 10), strengths, weaknesses, and missing concepts
- View a reference answer for any question
- Practice similar questions to reinforce weak areas

### Mock Session (Adaptive)
- Start a full mock interview session
- Questions adapt based on your performance — weak areas trigger targeted follow-up questions
- Total of 5 questions per session
- Receive a full session report with average score on completion

### History
- View all past mock sessions
- Filter by completed or incomplete
- See role, difficulty, score, and date for each session

### Authentication
- Secure signup and login with JWT
- Protected routes for authenticated users only

---

## Tech Stack

**Frontend**
- React
- Tailwind CSS
- React Router

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication

**AI**
- OpenAI API (question generation and answer evaluation)

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB
- OpenAI API key

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/interviewai.git
cd interviewai

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
```

### Running the App

```bash
# Start the backend
cd server
npm run dev

# Start the frontend
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Project Structure

```
interviewai/
├── client/                 # React frontend
│   ├── src/
│   │   ├── API/            # Axios instance
│   │   ├── context/        # Auth context
│   │   ├── pages/          # All page components
│   │   └── main.jsx
├── server/                 # Express backend
│   ├── controllers/        # Route controllers
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   └── index.js
```

---

## API Endpoints

| Method | Endpoint                       | Description                                             |
|--------|------------------------------- |-------------------------------------------------------- |
| POST   | `/auth/signup`                 | Register a new user                                     |
| POST   | `/auth/login`                  | Login and receive token                                 |
| POST   | `/interview/generate-question` | Generate a practice question                            |
| POST   | `/interview/evaluate`          | Evaluate a submitted answer                             |
| GET    | `/interview/answer/:id`        | Get reference answer                                    |
| POST   | `/interview/similar/:id`       | Get a similar question                                  |
| POST   | `/mock/start`                  | Start a mock session                                    |
| POST   | `/mock/submit/:sessionId`      | Submit an answer in a session                           |
| GET    | `/mock/report/:sessionId`      | Get full report and results for a completed mock session|
| GET    | `/mock/history`                | Get all past mock sessions                              |

---


# AI-Enhanced College Timetable & Attendance Management System

An intelligent web application for colleges that automates timetable management, attendance tracking, and personalized student development using CNN-based face recognition.

## Features

### Core Features
- **Automated Attendance**: CNN-based face recognition for automatic attendance marking
- **Real-time Updates**: Live attendance tracking and notifications
- **Timetable Management**: AI-synced timetables for students and faculty
- **Task Assignment**: Faculty can assign tasks with automatic student notifications
- **AI Recommendations**: Personalized learning suggestions during free periods
- **Gamification**: Points system, leaderboards, and progress tracking

### User Portals
1. **Faculty Portal**
   - View AI-synced timetable with 7 teaching periods and fixed breaks/lunch
   - Mark presence or absence per period
   - Assign tasks for each period
   - Monitor real-time attendance
   - Receive notifications for free periods or pending tasks

2. **Student Portal**
   - View AI-enhanced timetable with faculty status and free slots
   - Automatic attendance marking
   - Personalized suggestions for micro-learning tasks
   - Daily routine integrating classes, free time, and long-term goals
   - Gamification: points, leaderboard, and progress tracking
   - Notifications for free slots and task assignments

3. **Admin Portal**
   - User management
   - System configuration
   - Analytics and reporting

## Technology Stack

### Backend
- Node.js + Express
- MongoDB/PostgreSQL
- JWT Authentication
- Socket.io for real-time updates
- Face Recognition: CNN model (TensorFlow/Keras)

### Frontend
- React
- TailwindCSS
- Recharts for data visualization
- React Router for navigation
- Context API for state management

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- Python (v3.8 or higher) for ML models
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/college-system.git
   cd college-system
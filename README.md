# Smart Timetable Generator

A modern, production-ready full-stack web application for automatically generating optimized study and class schedules.

## 🎨 Features

- **AI-Powered Scheduling**: Automatically generate conflict-free timetables
- **Modern UI**: Premium SaaS design with dark mode support
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **PDF Export**: Download timetables in multiple formats
- **Teacher Management**: CRUD operations with conflict detection
- **Calendar Integration**: Weekly and monthly calendar views
- **Real-time Notifications**: Toast notifications for all actions
- **Admin Panel**: Comprehensive dashboard for administrators
- **PWA Support**: Progressive Web App capabilities

## 🛠 Tech Stack

### Frontend
- React.js + Vite
- Tailwind CSS
- Framer Motion (animations)
- React Router
- Axios (API calls)
- React Hot Toast
- FullCalendar

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication
- bcryptjs

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 📁 Project Structure

```
smart-timetable-generator/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── layouts/         # Layout components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── store/           # State management
│   │   ├── styles/          # Global styles
│   │   └── utils/           # Utility functions
│   └── package.json
├── backend/                  # Node.js + Express application
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Custom middleware
│   │   ├── utils/           # Utility functions
│   │   ├── config/          # Configuration files
│   │   └── server.js        # Express server
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB Atlas account

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/smart-timetable-generator.git
cd smart-timetable-generator
```

2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

3. Setup Backend
```bash
cd ../backend
npm install
npm run dev
```

4. Configure Environment Variables
Create `.env` files in both frontend and backend directories

## 📝 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=Smart Timetable Generator
```

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

## 🏗️ API Endpoints

### Authentication
- `POST /api/auth/register` - Student registration
- `POST /api/auth/login` - Student login
- `POST /api/auth/forgot-password` - Password reset

### Timetable
- `POST /api/timetable/generate` - Generate new timetable
- `GET /api/timetable` - Get user timetables
- `PUT /api/timetable/:id` - Update timetable
- `DELETE /api/timetable/:id` - Delete timetable

### Teachers
- `POST /api/teachers` - Add teacher
- `GET /api/teachers` - Get all teachers
- `PUT /api/teachers/:id` - Update teacher
- `DELETE /api/teachers/:id` - Delete teacher

### Subjects
- `POST /api/subjects` - Add subject
- `GET /api/subjects` - Get all subjects
- `PUT /api/subjects/:id` - Update subject
- `DELETE /api/subjects/:id` - Delete subject

## 🎨 Theme Colors

- **Primary**: Royal Blue (#2563EB)
- **Secondary**: Soft Pink (#EC4899)
- **Background**: White with subtle gradients
- **Dark Mode**: Slate variants

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔐 Security Features

- JWT token-based authentication
- bcryptjs password hashing
- CORS protection
- Input validation and sanitization
- Rate limiting

## 📦 Deployment

### Frontend (Vercel)
```bash
npm install -g vercel
vercel
```

### Backend (Render)
- Connect GitHub repository
- Set environment variables
- Deploy from main branch

## 📄 License

MIT License - feel free to use this project for any purpose.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@smarttimetable.com or open an issue on GitHub.

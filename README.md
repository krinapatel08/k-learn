# K-Learn AI Learning Platform

A modern, AI-powered learning platform that creates personalized learning paths and interactive quizzes for students.

## ✨ Features

### 🎨 Modern Light Theme Design
- **Beautiful Light Theme**: Clean, modern design perfect for education
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Elegant transitions and hover effects
- **Professional UI**: Modern cards, gradients, and typography

### 🧠 AI-Powered Learning
- **Personalized Learning Paths**: AI-generated curricula tailored to your goals
- **Interactive Quizzes**: Test your knowledge with AI-generated assessments
- **Progress Tracking**: Monitor your learning journey with detailed analytics
- **AI Tutor Support**: Get instant help from your personal AI tutor

### 📊 Dashboard Features
- **Learning Path Generation**: Create custom learning paths with AI
- **Progress & Saved Paths**: Track and manage your learning progress
- **Quiz & Tutor**: Interactive learning tools (coming soon)
- **Real-time Updates**: Live progress tracking and statistics

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase project
- Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd k-learn-ai-path
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Firebase Configuration**
   Update `src/firebase.js` with your Firebase project details:
   ```javascript
   const firebaseConfig = {
     apiKey: "your_api_key",
     authDomain: "your_project.firebaseapp.com",
     projectId: "your_project_id",
     storageBucket: "your_project.firebasestorage.app",
     messagingSenderId: "your_sender_id",
     appId: "your_app_id"
   };
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 How to Use

### 1. Create an Account
- Sign up with your email and password
- Your account will be securely stored in Firebase

### 2. Generate Learning Paths
- Navigate to "Generate Path" in the dashboard
- Enter your learning goals and preferences
- AI will create a personalized learning path

### 3. Track Progress
- View your saved learning paths
- Mark modules as completed
- Monitor your overall progress

### 4. Take Quizzes
- Test your knowledge with AI-generated quizzes
- Get instant feedback and explanations

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **AI**: Google Gemini API
- **Build Tool**: Vite
- **Deployment**: Vercel/Netlify ready

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#3B82F6` - Main brand color
- **Secondary Orange**: `#F97316` - Accent color
- **Success Green**: `#22C55E` - Progress indicators
- **Education Colors**: Blue, Orange, Green, Purple, Yellow

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 400, 500, 600, 700
- **Responsive**: Scales from mobile to desktop

### Components
- **Cards**: Modern, rounded with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Clean inputs with focus states
- **Navigation**: Intuitive sidebar and mobile menu

## 🔧 Development

### Project Structure
```
src/
├── components/
│   ├── auth/          # Authentication components
│   ├── dashboard/     # Dashboard and navigation
│   ├── learning/      # Learning path components
│   ├── quiz/          # Quiz and tutor components
│   └── ui/            # Reusable UI components
├── context/           # React context providers
├── services/          # API and Firebase services
├── hooks/             # Custom React hooks
└── pages/             # Page components
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **Tailwind CSS** for the utility-first styling
- **Firebase** for authentication and database
- **Google Gemini** for AI capabilities
- **React** and **TypeScript** for the development experience

---

**Built with ❤️ for better education**

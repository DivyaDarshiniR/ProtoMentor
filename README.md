# 🚀 ProtoMentor - AI-Powered Engineering Mentor

ProtoMentor is an AI-powered platform that helps engineering students co-design, plan, and build physical mini-projects (electronics/mechanical/IoT) using Google Gemini AI.

## 🎯 Core Principle

This project is built entirely on **Google technologies**, especially **Google Gemini**. Every feature demonstrates why Google's AI stack is the best choice for intelligent, adaptive engineering mentorship.

## 🧩 Technology Stack

### Primary (Heart of the System)
- **Google Gemini API** - Multimodal reasoning engine for:
  - Project idea generation
  - Design reasoning
  - Step-by-step build logic
  - Skill-level adaptation
  - Image understanding (circuit validation)

### Supporting Google Technologies
- **Firebase** - Authentication, project storage, session memory
- **Google Cloud Functions** - Gemini prompt orchestration, business logic
- **Google Vision (via Gemini multimodal)** - Analyze uploaded circuit/project images
- **Google Maps/Places API** - Suggest local component vendors
- **Google Cloud Storage** - Store diagrams, uploads, BOM files

## ✨ Features

### 1. AI Project Ideation Engine
- Input: Project idea, budget, skill level, available components
- Output: Refined project description, learning objectives, difficulty rating, estimated build time
- Powered by: **Google Gemini Pro**

### 2. AI Design & Explanation Engine
- Breaks projects into functional blocks
- Explains logical flow and component choices
- Adapts explanations to skill level
- Powered by: **Google Gemini Pro**

### 3. Bill of Materials (BOM) Generator
- Generates comprehensive component lists with specifications
- Suggests alternatives based on budget
- Includes tools and safety equipment
- Powered by: **Google Gemini Pro**

### 4. Component Sourcing
- Uses Google Maps/Places API to find local vendors
- Suggests online platforms
- Shows availability and cost efficiency
- Powered by: **Google Maps/Places API**

### 5. Step-by-Step Build Guide
- Ordered assembly steps with safety warnings
- Testing checkpoints
- Troubleshooting guide
- Mentor-like, encouraging tone
- Powered by: **Google Gemini Pro**

### 6. Visual Validation (WOW FEATURE) ⭐
- Upload circuit/project photos
- AI analyzes wiring correctness
- Identifies component placement issues
- Provides constructive feedback
- Powered by: **Google Gemini Pro Vision**

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key ([Get it here](https://aistudio.google.com/app/apikey))
- (Optional) Firebase project for full functionality
- (Optional) Google Maps API key for component sourcing

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd protomentor
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   
   Create `server/.env`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=5000
   ```

   (Optional) For Firebase, add:
   ```env
   FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
   ```

   (Optional) For Google Maps:
   ```env
   GOOGLE_MAPS_API_KEY=your_maps_api_key
   ```

4. **Set up Firebase (Optional)**
   
   See `SETUP_FIREBASE.md` for detailed instructions.

   Update `client/src/config/firebase.ts` with your Firebase config.

5. **Start the development servers**
   ```bash
   npm run dev
   ```
   This starts both the backend (port 5000) and frontend (port 3000) servers.

### Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## 📖 Usage

1. **Start a Project**: Go to "AI Project Ideation" and enter your project idea
2. **Understand Design**: Use "Design Workspace" to get AI explanations
3. **Get Components**: Generate BOM and find vendors
4. **Build**: Follow the step-by-step build guide
5. **Validate**: Upload circuit photos for AI-powered validation

## 🔥 Why Google Technologies?

### Google Gemini
- **Multimodal capabilities**: Understands both text and images
- **Context-aware reasoning**: Adapts to skill levels and constraints
- **Natural language**: Generates student-friendly explanations
- **Real-time**: Fast responses for interactive learning

### Firebase
- **Real-time database**: Instant project synchronization
- **Authentication**: Secure student accounts
- **Storage**: Store project images and files
- **Scalability**: Handles growth automatically

### Google Cloud Functions
- **Serverless**: No infrastructure management
- **Cost-effective**: Pay only for what you use
- **Integration**: Seamless with other Google services

### Google Maps/Places API
- **Real-world integration**: Find actual component vendors
- **Location-aware**: Suggest nearby stores
- **Comprehensive data**: Ratings, addresses, availability

## 🎓 Example Projects

ProtoMentor can help build:
- Solar-powered fan
- Water level alarm
- Vacuum cleaner
- Smart buzzer systems
- IoT sensors
- And much more!

## 📝 License

MIT License

## 🙏 Acknowledgments



---

**Note**: This project demonstrates the power of Google's AI stack for educational applications. The combination of Gemini's reasoning, Firebase's infrastructure, and Google Cloud's services creates a unique, scalable learning platform.





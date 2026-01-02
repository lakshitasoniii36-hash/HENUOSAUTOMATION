# AI Automation Platform

A production-ready AI automation web application featuring six fully functional AI agents with a stunning 3D galaxy interface.

## 🚀 Features

- **6 Fully Functional AI Agents:**
  - **Nexus Query**: Contextual RAG for intelligent document retrieval
  - **Streamline**: News aggregation and podcast recommendations
  - **Wanderlust AI**: Travel planning with memory and personalization
  - **EduSynth**: Multi-agent teaching system
  - **Grandmaster AI**: Chess analysis and gameplay
  - **InsightForge**: Natural language data analysis

- **Modern UI/UX:**
  - 3D galaxy background with animated stars
  - Glassmorphism design with smooth transitions
  - Dark theme with purple/silver accents
  - Responsive and optimized for performance

- **Production-Ready Backend:**
  - Clean REST API architecture
  - Request validation with Zod
  - Comprehensive error handling
  - Timeout and retry safety
  - Environment variable support

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## 🛠️ Getting Started

1. **Clone and install dependencies:**
   ```bash
   cd ai-automation-app
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
ai-automation-app/
├── app/
│   ├── api/
│   │   ├── agents/          # AI agent API endpoints
│   │   └── contact/         # Contact form endpoint
│   ├── automations/         # Agent detail pages
│   ├── contact/             # Contact page
│   ├── henu-os/             # HENU OS page
│   └── page.tsx             # Home/Automations page
├── components/              # Reusable React components
├── lib/                     # Utilities and agent definitions
└── public/                  # Static assets
```

## 🎨 Design System

- **Color Palette:** Dark (#0a0a0f), Silver (#e2e8f0), Light Purple (#c084fc)
- **Background:** 3D galaxy with animated stars (Three.js)
- **UI Style:** Glassmorphism with backdrop blur and subtle glows
- **Typography:** Geist Sans (Vercel font)

## 🔧 Configuration

### Environment Variables

- `OPENAI_API_KEY` (required): Your OpenAI API key for AI agent functionality

### API Endpoints

Each agent has its own endpoint:
- `/api/agents/contextual-rag` - Nexus Query
- `/api/agents/news-podcast` - Streamline
- `/api/agents/travel-memory` - Wanderlust AI
- `/api/agents/teaching-team` - EduSynth
- `/api/agents/chess` - Grandmaster AI
- `/api/agents/data-analysis` - InsightForge

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your `OPENAI_API_KEY` in the environment variables section
4. Deploy!

### Other Platforms

The app is compatible with any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For questions or support, use the Contact page in the application.

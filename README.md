# AI B2B Email Generator

A premium, modern web application that automatically researches target companies and generates hyper-personalized B2B cold outreach emails. Built with Next.js, Framer Motion, and AI API integrations.

## ✨ Features

- **Deep Web Research**: When using Google Gemini, the app uses live web search grounding to look up recent news, funding, and challenges about the target company.
- **"Bring Your Own Key" (BYOK)**: Secure, client-side API key input. Your key is never stored on a server.
- **Any Chatbot API Supported**: 
  - Works out-of-the-box with **Google Gemini**.
  - Fully compatible with **OpenAI-compatible endpoints** (OpenAI, Groq, OpenRouter, Together AI, or local models like LM Studio/Ollama).
- **Beautiful UI**: Dark-mode glassmorphism design, smooth animations, and a seamless user experience.
- **Copy to Clipboard**: One-click copy for the generated email and subject line.

---

## 🚀 Getting Started Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your computer.

### 1. Install Dependencies
Open your terminal in this project folder and run:
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

### 3. Open the App
Open your browser and navigate to: [http://localhost:3000](http://localhost:3000)

---

## 🔑 How to Use Live APIs

This app allows you to use almost any AI provider. Here is how to configure the app for the most popular free and paid APIs.

### 1. Using Google Gemini (Recommended - Best Research)
*Google Gemini is recommended because it utilizes live Google Search to research the company before writing the email.*
- **AI Provider**: `Google Gemini`
- **API Key**: Get a free key from [Google AI Studio](https://aistudio.google.com/app/apikey)
- *(No Base URL or Model Name needed)*

### 2. Using Groq (Lightning Fast & Free)
*Groq provides access to open-source models (like Llama 3) at incredibly fast speeds.*
- **AI Provider**: `OpenAI Compatible`
- **API Key**: Get a free key from [Groq Console](https://console.groq.com/keys)
- **Base URL**: `https://api.groq.com/openai/v1`
- **Model Name**: `llama-3.1-8b-instant` (or `mixtral-8x7b-32768`)

### 3. Using OpenAI (ChatGPT)
- **AI Provider**: `OpenAI Compatible`
- **API Key**: Your OpenAI `sk-...` key
- **Base URL**: `https://api.openai.com/v1`
- **Model Name**: `gpt-4o-mini` or `gpt-4o`

### 4. Using OpenRouter (Access to Hundreds of Models)
- **AI Provider**: `OpenAI Compatible`
- **API Key**: Your OpenRouter key
- **Base URL**: `https://openrouter.ai/api/v1`
- **Model Name**: e.g., `google/gemini-2.5-flash` or `qwen/qwen-2.5-72b-instruct`

### 5. Running Completely Free & Offline (Local AI)
You can run this app entirely offline using **LM Studio** or **Ollama**:
- Start your local server (e.g., LM Studio on port 1234).
- **AI Provider**: `OpenAI Compatible`
- **API Key**: `local` *(can be any text)*
- **Base URL**: `http://localhost:1234/v1` (or `http://localhost:11434/v1` for Ollama)
- **Model Name**: *(Leave blank or use your downloaded model's name)*

---

## 🛠️ Tech Stack
- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: Vanilla CSS with modern CSS Variables (Dark Mode / Glassmorphism)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **AI Integration**: `@google/genai` (Gemini) & `openai` SDK (for everything else)

## 📦 Deployment
This app is fully prepared for production deployment.
1. Push this code to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
3. Import your repository. The platform will automatically detect Next.js and build your app!

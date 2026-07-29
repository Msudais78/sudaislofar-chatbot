# 🤖 AI Chatbot Application

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Version: 1.0.0](https://img.shields.io/badge/Version-1.0.0-green.svg)

A modern, responsive, and intelligent chatbot application powered by Large Language Models (LLMs). This application provides a seamless conversational interface, retaining chat history, and supporting markdown rendering for rich text responses.

## ✨ Features

*   **Real-time Conversations:** Fast and responsive chat interface.
*   **Contextual Awareness:** Remembers the history of the conversation for fluid dialogue.
*   **Rich Text Support:** Renders Markdown, code blocks with syntax highlighting, and tables natively.
*   **Customizable AI Personality:** Easily adjust system prompts to change the chatbot's behavior and tone.
*   **Responsive Design:** Works seamlessly on desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

*(Update this section based on what you actually used)*
*   **Frontend:** [React](https://reactjs.org/) / [Next.js](https://nextjs.org/)
*   **Backend:** [Node.js](https://nodejs.org/) / [Express](https://expressjs.com/) (or Python/FastAPI)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **AI Provider:** [OpenAI API](https://openai.com/) / [Google Gemini](https://deepmind.google/technologies/gemini/)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   [Node.js](https://nodejs.org/) (v16.0 or higher)
*   [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
*   An API key from your chosen LLM provider (e.g., OpenAI, Anthropic, or Google)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/yourusername/your-chatbot-repo.git](https://github.com/yourusername/your-chatbot-repo.git)
    cd your-chatbot-repo
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Environment Setup:**
    Create a `.env` file in the root directory and add your specific configuration variables. You can copy the provided `.env.example`:
    ```bash
    cp .env.example .env
    ```
    
    *Inside your `.env` file:*
    ```env
    PORT=3000
    LLM_API_KEY=your_api_key_here
    SYSTEM_PROMPT="You are a helpful, intelligent assistant."
    ```

### Running the Application

**Development Mode:**
```bash
npm run dev
# or
yarn dev

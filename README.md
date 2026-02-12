# DevDebate 🤖⚖️

**DevDebate** is an AI-powered code review arena where three distinct AI personas—a ruthless Critic, a passionate Defender, and an unbiased Moderator—debate the quality, security, and performance of your code in real-time.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🚀 How It Works

1.  **Submit Code**: You paste a snippet of code into the "Terminal" input.
2.  **The Debate Begins**:
    *   🔴 **The Critic** attacks the code, finding bugs, security flaws, and bad practices.
    *   🔵 **The Defender** counters, justifying design choices and highlighting strengths.
3.  **The Verdict**:
    *   🟢 **The Moderator** weighs both arguments and delivers a final, unbiased score and summary.

## ✨ Key Features

-   **Multi-Agent Orchestration**: Powered by the Vercel AI SDK and OpenAI `gpt-4o`.
-   **Real-Time Streaming**: Watch the debate unfold live with a "Headless" UI implementation.
-   **Premium "Destra" UI**: A futuristic dark theme with glassmorphism, circuit line effects, and neon accents.
-   **Responsive Design**: A split-card layout optimized for readability and engagement.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/docs)
-   **Icons**: [Lucide React](https://lucide.dev/)

---

## � Getting Started

### Prerequisites
-   Node.js 18+ installed.
-   An OpenAI API Key.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/dannymairena01/dev-debate.git
    cd dev-debate
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment**:
    Rename `.env.local.example` to `.env.local` and add your key:
    ```bash
    OPENAI_API_KEY=sk-your-api-key-here
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) to start debating!

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

# 🎬 IMDb AI Sentiment Analyzer

A modern web application built with Next.js that extracts movie details and audience reviews from IMDb, then uses Google's Gemini AI to analyze and summarize the overall audience sentiment.

## ✨ Features

* **Instant Movie Data:** Fetches movie posters, release years, ratings, plot summaries, and top cast using concurrent web scraping (Cheerio).
* **AI Sentiment Analysis:** Uses the Gemini API to read top audience reviews and generate a concise summary.
* **Smart Classification:** Automatically badges movies as `Positive`, `Mixed`, or `Negative` based on AI context.
* **Modern UI:** Clean, responsive, and accessible interface built with Tailwind CSS.
* **Optimized Performance:** Utilizes Next.js App Router and concurrent data fetching for fast response times.

## 🛠️ Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Scraping:** Cheerio
* **AI Integration:** Google Generative AI SDK (Gemini)
* **Testing:** Jest & React Testing Library

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed and a valid API key from [Google AI Studio](https://aistudio.google.com/).

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/imdb-sentiment-analyzer.git](https://github.com/your-username/imdb-sentiment-analyzer.git)
   cd imdb-sentiment-analyzer

   Install dependencies:

Bash
npm install
Set up environment variables:
Create a .env.local file in the root directory and add your Gemini API key:

Code snippet
GEMINI_API_KEY=your_actual_api_key_here
Run the development server:

Bash
npm run dev
Open http://localhost:3000 in your browser.

🧪 Testing
To run the Jest test suite:

Bash
npm run test
☁️ Deployment (Vercel)
This project is optimized for deployment on Vercel:

Push your code to a GitHub repository.

Log in to Vercel and click Add New Project.

Import your GitHub repository.

In the Environment Variables section, add GEMINI_API_KEY and your actual key.

Click Deploy.

📝 Note on Web Scraping
This project relies on DOM selectors from IMDb. If IMDb updates their HTML structure, the Cheerio selectors in app/api/movie/route.ts may need to be updated.


---

### How to Push to GitHub and Deploy

Now that your README is ready, here are the exact terminal commands to get your code onto GitHub:

**1. Initialize and Push to GitHub:**
Run these commands in your VS Code terminal (replace the URL with your actual empty GitHub repo URL):
```bash
git add .
git commit -m "Initial commit: IMDb Sentiment Analyzer"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
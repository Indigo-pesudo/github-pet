# GitHub Pet 🐾

A virtual pet that grows as you contribute to GitHub! Track your coding activity, earn XP, unlock achievements, and watch your pet level up.

## ✨ Features

- **GitHub Integration:** Fetch contribution data using the GitHub GraphQL API.
- **Contribution Tracking:** Display total GitHub contributions and current contribution streak.
- **XP System:** Earn 10 XP for each newly detected contribution.
- **Level Progression:** Buddy levels up every 500 XP.
- **XP Persistence:** Save Buddy's XP and contribution baseline using browser localStorage.
- **Achievements:** Unlock milestones based on contribution count and streak.
- **Dashboard:** View Buddy's level, XP progress, contribution statistics, and achievements.

## 🛠️ Technologies Used

- Next.js
- React
- JavaScript
- CSS Modules
- Git and GitHub
- GitHub GraphQL API
- Browser localStorage

## 🐾 Meet Buddy

Buddy is your virtual coding companion.

Your GitHub contributions help Buddy earn experience points and grow through different levels.

| Activity | Reward |
|---|---:|
| New GitHub contribution | 10 XP |
| Every 500 XP | Level up |

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Indigo-pesudo/github-pet.git
```

### 2. Navigate to the Next.js application

```bash
cd github-pet/frontend-next
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure your GitHub token

Create a `.env.local` file inside the `frontend-next` folder.

Add:

```env
GITHUB_TOKEN=your_github_token
```

Replace `your_github_token` with your own GitHub personal access token.

**Important:** Never commit `.env.local` or expose your token in frontend code.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```text
github-pet/
│
├── frontend-next/
│   ├── app/
│   │   ├── api/
│   │   │   ├── pet/
│   │   │   └── github/
│   │   │       └── contributions/
│   │   ├── components/
│   │   │   ├── Pet.jsx
│   │   │   └── Pet.module.css
│   │   ├── page.js
│   │   ├── page.module.css
│   │   ├── globals.css
│   │   └── layout.js
│   │
│   └── .env.local
│
└── README.md
```

## 📚 Learning Goals

- Git and GitHub fundamentals
- React and Next.js
- JavaScript and React Hooks
- GitHub GraphQL API integration
- Contribution streak calculation
- XP and level progression systems
- CSS and responsive dashboard design
- API development and environment variables

## 🔮 Future Improvements

- Animated SVG pet characters
- More pet types and customization
- Additional achievements
- Improved XP persistence across devices
- Deployment and public demo

## 📌 Project Status

The core GitHub integration, contribution tracking, XP system, level progression, and dashboard are implemented.

Currently completing final testing and project preparation.

---

**Built as a learning project with JavaScript, React, Next.js, and GitHub GraphQL API.** 🐾
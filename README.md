# GitExplorer

This repository contains my submission for the Studio Graphene full-stack engineering exercise. GitExplorer is a full-stack web application designed to search for GitHub profiles and explore their public repositories. It implements a clean, dark-themed user interface to present user statistics, a visual chart of language distributions, and detailed information about each repository. It uses an Express backend to proxy the GitHub API and an in-memory cache to manage rate limits efficiently without hitting the GitHub API directly from the frontend.

## Live Demo Links

*Pending Deployment* 
(This project is currently configured to run locally. If deployed to Vercel/Render, the live URLs would be placed here.)

## Tech Stack

- **React 18**: Chosen for its robust component-based architecture and widespread ecosystem.
- **Vite**: Used for scaffolding the frontend due to its incredibly fast development server and optimized build process.
- **Express**: A minimal and flexible Node.js web application framework, perfect for building out the backend REST APIs quickly.
- **node-fetch**: A lightweight HTTP client used on the server side to fetch data from the GitHub API seamlessly.
- **Recharts**: Selected for the language distribution chart due to its simplicity and seamless integration with React components.
- **cors**: Essential middleware for the backend to allow cross-origin requests from the frontend development server and the deployed application.
- **dotenv**: Used to manage environment variables securely, keeping secrets like GitHub tokens out of source code.
- **Jest & Supertest**: Chosen for backend testing to ensure reliable routing and API responses without starting a full server instance.

## How to Run Locally

To get this project running on your local machine, follow these steps:

```bash
git clone <repo>

# Backend
cd server
npm install
cp .env.example .env   # add your GitHub token if you have one
npm start

# Frontend (new terminal)
cd client
npm install
npm run dev
```

Open http://localhost:5173 to view the application in your browser.

## API Documentation

### `GET /api/github/user/:username`

- **Description**: Fetches GitHub user profile and the first page of their repositories.
- **Params**: `username` (string) - The GitHub username to search for.
- **Response 200**: 
  ```json
  { 
    "user": { ... }, 
    "repos": [ ... ], 
    "totalRepos": 42, 
    "fromCache": false 
  }
  ```
- **Response 404**: `{ "error": "User not found" }`
- **Response 429**: `{ "error": "GitHub rate limit exceeded. Please try again later." }`
- **Response 500**: `{ "error": "Something went wrong" }`

### `GET /api/github/user/:username/repos?page=:page`

- **Description**: Fetches a specific page of repositories for a user to handle pagination.
- **Query**: `page` (number, default 1) - The page number to fetch.
- **Response 200**: 
  ```json
  { 
    "repos": [ ... ], 
    "page": 2, 
    "hasMore": true,
    "fromCache": false
  }
  ```

## Project Structure

```
github-explorer/
├── client/                        # React + Vite frontend workspace
│   ├── public/                    # Static assets
│   ├── src/                       # Application source code
│   │   ├── components/            # Reusable React components
│   │   │   ├── TopBar.jsx         # Header and inline search input
│   │   │   ├── HeroPage.jsx       # Landing page with search and feature cards
│   │   │   ├── UserProfile.jsx    # Displays GitHub user details and stats
│   │   │   ├── RepoList.jsx       # Grid rendering repository cards
│   │   │   ├── RepoCard.jsx       # Individual repository display with expand toggle
│   │   │   ├── RepoSkeleton.jsx   # Shimmer effect placeholder for loading
│   │   │   ├── LanguageChart.jsx  # Recharts chart for language distribution
│   │   │   └── ErrorMessage.jsx   # Error UI display
│   │   ├── hooks/                 # Custom React hooks
│   │   │   ├── useGitHub.js       # Manages GitHub API state and fetching logic
│   │   │   └── useDebounce.js     # Helper hook to delay search triggering
│   │   ├── utils/                 # Utility scripts
│   │   │   └── formatters.js      # Formatting helpers for numbers and dates
│   │   ├── App.jsx                # Main application component layout
│   │   ├── App.css                # Global CSS variables and styling
│   │   └── main.jsx               # React DOM entry point
│   ├── vite.config.js             # Vite configuration and proxy setup
│   └── package.json               # Frontend dependencies and scripts
│
├── server/                        # Node.js + Express backend workspace
│   ├── routes/                    # API route definitions
│   │   └── github.js              # GitHub API endpoints integration
│   ├── services/                  # Business logic services
│   │   └── githubService.js       # Handles external GitHub API calls
│   ├── middleware/                # Express middleware
│   │   └── errorHandler.js        # Global error interception
│   ├── cache/                     # Caching mechanisms
│   │   └── inMemoryCache.js       # Simple map-based cache with TTL validation
│   ├── __tests__/                 # Test directory
│   │   └── github.test.js         # Integration tests for GitHub routes
│   ├── index.js                   # Backend server initialization
│   └── package.json               # Backend dependencies and scripts
│
└── README.md                      # Project documentation (this file)
```

## Next Steps

- **What I chose not to do**: I initially implemented a "recently searched" feature using localStorage. However, based on user experience testing and feedback, I removed it in favor of a cleaner hero design and an explicit "Suggested User" button. I also removed search-as-you-type debouncing, as it triggered too prematurely during typical username typing, opting for an explicit "Enter/Click" flow instead.
- **What I would build next**: 
  - Add GitHub token auth UI so users can provide their own token to avoid shared rate limits.
  - Add repository search/filter by language or topic within the user's profile.
  - Replace the in-memory cache with Redis for persistence across server restarts.
  - Expand test coverage to the frontend React components using React Testing Library.

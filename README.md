Responsive UI in React Using useContext Hook
📌 Project Overview

This project demonstrates how to build a responsive user interface using React's useContext Hook for global state management. It allows multiple components to access and update shared state without prop drilling.

The application uses reusable components such as Card and Button, along with React Context API to manage a shared counter.

🚀 Features
React Context API: Manage global application state using createContext() and useContext().
Global State Management: Share count values across multiple components.
Reusable Components: Create reusable Card and Button components.
Props Handling: Pass dynamic data between parent and child components.
Interactive UI: Increment the counter by clicking buttons.
Responsive Design: Adapt the UI for desktop, tablet, and mobile screens.
Component-Based Architecture: Organize the application into reusable components.
🛠️ Technologies Used
React.js
JavaScript (ES6+)
React Hooks (useState, useContext)
Context API
HTML5
CSS3
CSS Media Queries
📂 Project Structure
text
src/
│
├── components/
│   ├── card/
│   │   ├── card.jsx
│   │   └── card.css
│   │
│   └── button/
│       ├── button.jsx
│       └── button.css
│
├── context/
│   ├── CountContext.jsx
│   └── CountProvider.jsx
│
├── App.jsx
├── App.css
└── main.jsx

⚙️ Installation and Setup
1. Clone the repository
bash
git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the project directory
bash
cd your-project-folder

3. Install dependencies
bash
npm install

4. Start the development server
bash
npm run dev

5. Open in browser

Visit:

text
http://localhost:5173

🧠 Concepts Demonstrated
1. createContext()

Creates a context to share data between React components.

2. useContext()

Allows child components to access shared context values without passing props through multiple levels.

3. useState()

Manages the counter state and updates the UI when the value changes.

4. Reusable Components

Card and Button components can be reused with different data using props.

🔄 Application Workflow
text
CountContext
     |
     v
CountProvider
     |
     v
    App
     |
     v
    Card
     |
     v
   Button
     |
     v
  useContext()
     |
     v
Update Shared Count

📱 Responsive Design

The application uses CSS Flexbox, CSS Grid, and media queries to create a responsive layout that works across different screen sizes.

Desktop: Full-width layout.
Tablet: Adaptive card layout.
Mobile: Single-column layout with mobile-friendly navigation.
🎯 Learning Objectives
Understand React Context API.
Learn global state management using useContext.
Avoid prop drilling.
Build reusable React components.
Understand component communication.

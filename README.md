# SaveSnip - Code Snippet Manager

A beginner-friendly full-stack application for managing and sharing code snippets with team collaboration.

## Features

- 🔐 **User Authentication** - Email/password authentication with JWT
- 📝 **Personal Snippets** - Store your private code snippets
- 👥 **Team Projects** - Create shared projects with collaborators
- 🎨 **Syntax Highlighting** - Monaco Editor with 25+ language support
- 🌓 **Dark/Light Mode** - Theme toggle with system preference detection
- 🔍 **Search & Filter** - Find snippets by title, language, or project
- 💾 **Auto-save** - Snippets automatically save as you type
- 🔑 **Role-based Access** - Owner, Editor, and Viewer permissions

## Tech Stack

### Backend
- **Node.js** + **Express** - REST API server
- **SQLite** + **better-sqlite3** - File-based database
- **bcrypt** - Password hashing
- **JSON Web Tokens** - Authentication
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 19** + **Vite** - Modern frontend framework
- **React Router** - Client-side routing
- **Monaco Editor** - VS Code-powered code editor
- **Axios** - HTTP client
- **Context API** - State management

## Project Structure

```
savesnip/
├── backend/
│   ├── src/
│   │   ├── config/          # Database & environment config
│   │   ├── models/          # Data models (User, Snippet, Project)
│   │   ├── services/        # Business logic
│   │   ├── controllers/     # Request handlers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth & error handling
│   │   └── server.js        # Express app entry point
│   ├── database/            # SQLite database file
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── contexts/        # Auth & Theme contexts
│   │   ├── pages/           # Login, Register, Dashboard
│   │   ├── services/        # API client
│   │   └── utils/           # Language detection, constants
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd savesnip
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

### Running the Application

1. **Start the backend server**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

2. **Start the frontend development server** (in a new terminal)
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

3. **Open your browser** and navigate to `http://localhost:3000`

## Usage

### Creating an Account
1. Click "Sign up" on the login page
2. Enter your name, email, and password
3. You'll be automatically logged in

### Managing Snippets
1. Click "+ New" to create a new snippet
2. Enter a title, description (optional), and code
3. Select or auto-detect the programming language
4. Snippets auto-save as you type
5. Click "Copy" to copy code to clipboard

### Working with Projects
1. Click the "+" button next to "Projects" in the sidebar
2. Enter a project name and click "Create"
3. Select the project to create snippets within it
4. Add team members (requires their email)

### Team Collaboration
- **Owner**: Full control (rename, delete, manage members)
- **Editor**: Can add and edit snippets
- **Viewer**: Read-only access

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Snippets
- `GET /api/snippets` - Get all accessible snippets
- `POST /api/snippets` - Create new snippet
- `GET /api/snippets/:id` - Get snippet by ID
- `PUT /api/snippets/:id` - Update snippet
- `DELETE /api/snippets/:id` - Delete snippet

### Projects
- `GET /api/projects` - Get user's projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add member
- `PUT /api/projects/:id/members/:userId` - Update member role
- `DELETE /api/projects/:id/members/:userId` - Remove member

## Database Schema

### Users
- `id`, `email`, `password_hash`, `name`, `created_at`, `updated_at`

### Projects
- `id`, `name`, `owner_id`, `created_at`, `updated_at`

### Snippets
- `id`, `title`, `description`, `code`, `language`, `user_id`, `project_id`, `created_at`, `updated_at`

### Project Members
- `id`, `project_id`, `user_id`, `role`, `invited_by`, `joined_at`

## Configuration

### Backend (.env)
```
PORT=5000
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### Frontend
API proxy is configured in `vite.config.js` to forward `/api` requests to the backend.

## Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## Future Enhancements

- [ ] Snippet tags and categories
- [ ] Export/import snippets
- [ ] Real-time collaboration
- [ ] Version history
- [ ] Code execution sandbox
- [ ] GitHub integration
- [ ] Snippet templates
- [ ] Share public snippets

## Learning Resources

This project demonstrates:
- Full-stack JavaScript development
- REST API design
- JWT authentication
- SQLite database operations
- React hooks and context
- Protected routes
- Role-based access control
- Auto-save functionality
- Code editor integration

## Troubleshooting

**Port already in use**: Change `PORT` in backend `.env` or Vite port in `vite.config.js`

**Database errors**: Delete `backend/database/savesnip.db` and restart the backend (creates fresh database)

**CORS errors**: Ensure backend is running and Vite proxy is configured

## License

MIT License - Feel free to use this project for learning!

## Contributing

This is a learning project. Feel free to fork and experiment!

---

Built with ❤️ as a beginner-friendly full-stack learning project
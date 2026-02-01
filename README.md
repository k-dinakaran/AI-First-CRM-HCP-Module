# AI-Powered Healthcare CRM

A modern Customer Relationship Management (CRM) system for healthcare organizations, powered by AI agents and featuring an intuitive chat interface.

## Overview

This application combines a robust Python backend with LLM-powered agents and a sleek React frontend to provide healthcare professionals with an intelligent CRM platform. It enables seamless interaction management, healthcare provider tracking, and AI-assisted communication.

## Project Structure

```
ai-CRM-healthcare/
├── app/                           # Python backend
│   ├── main.py                    # Application entry point
│   ├── agents/                    # LLM agents and workflows
│   │   ├── graph.py              # Agent graph/workflow definition
│   │   ├── prompts.py            # LLM prompts
│   │   ├── state.py              # State management
│   │   └── tools.py              # Agent tools
│   ├── api/                       # API routes
│   │   └── routes/
│   │       ├── auth.py           # Authentication endpoints
│   │       └── interaction.py    # Interaction endpoints
│   ├── core/                      # Core configurations
│   │   ├── config.py             # App configuration
│   │   └── llm.py                # LLM initialization
│   ├── db/                        # Database layer
│   │   └── database.py           # Database setup
│   ├── models/                    # Data models
│   │   ├── hcp.py               # Healthcare Professional model
│   │   ├── interaction.py       # Interaction model
│   │   ├── material_shared.py   # Shared Material model
│   │   ├── product.py           # Product model
│   │   └── user.py              # User model
│   ├── services/                  # Business logic
│   │   └── interaction_service.py
│   └── utils/                     # Utility functions
│       ├── json_parser.py
│       └── json_utils.py
│
├── frontend/                      # React/TypeScript frontend
│   ├── src/
│   │   ├── App.tsx               # Main App component
│   │   ├── main.tsx              # Entry point
│   │   ├── app/
│   │   │   └── store.ts          # Redux store
│   │   ├── components/           # Reusable components
│   │   │   └── layout/
│   │   │       └── AppLayout.tsx
│   │   └── features/             # Feature modules
│   │       ├── api/
│   │       │   └── apiSlice.ts
│   │       ├── chat/
│   │       │   ├── ChatInterface.tsx
│   │       │   └── chatSlice.ts
│   │       └── interaction/
│   │           ├── InteractionForm.tsx
│   │           └── interactionSlice.ts
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── requirements.txt               # Python dependencies
└── README.md
```

## Technology Stack

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.x
- **AI**: LLM Agents with LangGraph
- **Database**: SQLAlchemy ORM
- **Authentication**: Token-based auth

### Frontend
- **Framework**: React 18+
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **HTTP Client**: RTK Query

## Prerequisites

- Python 3.9+
- Node.js 16+
- npm or yarn
- Git

## Installation

### Backend Setup

1. **Navigate to the project root**:
   ```bash
   cd ai-CRM-healthcare
   ```

2. **Create a Python virtual environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**:
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

### Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install Node dependencies**:
   ```bash
   npm install
   ```

3. **Build for production** (optional):
   ```bash
   npm run build
   ```

## Usage

### Running the Backend

1. **Ensure the virtual environment is activated**
2. **Start the FastAPI server**:
   ```bash
   python app/main.py
   ```
   - Server runs on `http://localhost:8000` by default
   - API documentation available at `http://localhost:8000/docs`

### Running the Frontend

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   - Application runs on `http://localhost:5173` by default

### Running Tests

```bash
python test_prompts_v2.py
```

## Features

- **AI-Powered Interactions**: LLM agents assist with customer interactions
- **Chat Interface**: Real-time chat with AI support
- **Healthcare Provider Management**: Track and manage healthcare professionals (HCPs)
- **Interaction Tracking**: Log and manage customer interactions
- **Material Management**: Share and track healthcare materials
- **Product Database**: Manage healthcare products
- **User Authentication**: Secure login and user management

## Environment Configuration

Create a `.env` file in the project root with the following variables:
```env
# Backend
DATABASE_URL=sqlite:///./test.db
SECRET_KEY=your-secret-key-here
LLM_API_KEY=your-llm-api-key

# Frontend
VITE_API_URL=http://localhost:8000
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/register` - User registration

### Interactions
- `GET /api/interactions` - List interactions
- `POST /api/interactions` - Create interaction
- `GET /api/interactions/{id}` - Get interaction details
- `PUT /api/interactions/{id}` - Update interaction

## Development

### Backend Development
- Add new routes in `app/api/routes/`
- Add new models in `app/models/`
- Add business logic in `app/services/`
- Agent prompts can be modified in `app/agents/prompts.py`

### Frontend Development
- Add new components in `src/components/`
- Add new feature modules in `src/features/`
- Update Redux slices for state management
- Use Tailwind CSS for styling

## Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Open a Pull Request

## Troubleshooting

### Backend Issues
- Ensure Python version is 3.9+
- Check that all dependencies are installed: `pip list`
- Verify database connection in `app/core/config.py`

### Frontend Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf .vite`
- Check that the backend server is running

## License

[Add your license information here]

## Support

For issues and questions, please open an issue on the repository.

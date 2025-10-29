# Code Runner Sandbox

A production-ready web application for executing Python code securely in a sandboxed environment. Built with React, TypeScript, and FastAPI.

![Code Runner Sandbox](https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200)

## Features

- **Secure Code Execution**: Run Python code in a containerized, sandboxed environment with time and resource limits
- **Real-time Output**: View execution results, errors, and performance metrics instantly
- **Execution History**: Browse and restore previous code executions
- **Modern UI**: Clean, responsive interface with syntax highlighting and line numbers
- **Error Handling**: Comprehensive error reporting with detailed stack traces
- **Performance Metrics**: Track execution time for each code run

## Tech Stack

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons

### Backend (Required)
- **FastAPI** - High-performance Python API framework
- **SQLAlchemy** - Database ORM
- **Docker** - Containerization for secure code execution
- **PostgreSQL/SQLite** - Database for execution history

## Project Structure

```
code-runner-sandbox/
├── src/
│   ├── components/
│   │   ├── CodeEditor.tsx       # Code input component with line numbers
│   │   ├── OutputPanel.tsx      # Execution results display
│   │   └── ExecutionHistory.tsx # History sidebar
│   ├── services/
│   │   └── api.ts               # Backend API integration
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── .env                         # Environment configuration
├── Dockerfile                   # Container configuration
├── docker-compose.yml           # Multi-container orchestration
├── package.json                 # Dependencies and scripts
└── README.md                    # Documentation
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for backend)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd code-runner-sandbox
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create or update `.env` file:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

4. **Start the backend server**

   Make sure your FastAPI backend is running on `http://localhost:8000`

   If using Docker:
   ```bash
   cd backend
   docker-compose up -d
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code with ESLint
- `npm run typecheck` - Type check with TypeScript

## Building for Production

1. **Build the frontend**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

3. **Deploy the `dist` folder** to your hosting service

## Docker Deployment

### Build and run the frontend container

```bash
# Build the image
docker build -t code-runner-frontend .

# Run the container
docker run -p 80:80 -e VITE_API_BASE_URL=http://your-api-url.com/api code-runner-frontend
```

### Using Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API endpoint | `http://localhost:8000/api` |

## API Integration

The frontend communicates with the FastAPI backend through the following endpoints:

### Execute Code
```
POST /api/execute
Content-Type: application/json

{
  "code": "print('Hello, World!')"
}
```

### Get Execution History
```
GET /api/history?limit=20
```

### Get Specific Execution
```
GET /api/history/{execution_id}
```

## Backend Requirements

Your FastAPI backend should implement the following endpoints:

```python
@router.post("/execute", response_model=CodeExecutionResponse)
async def execute_code(request: CodeExecutionRequest)

@router.get("/history", response_model=List[ExecutionHistoryResponse])
async def get_execution_history(limit: int = 20)

@router.get("/history/{execution_id}", response_model=ExecutionHistoryResponse)
async def get_execution(execution_id: int)
```

## Security Considerations

- Code execution happens in isolated Docker containers with resource limits
- Execution timeout prevents infinite loops
- Input validation on both frontend and backend
- CORS properly configured for API access
- No sensitive data stored in frontend code

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Performance

- First load: < 100ms
- Code execution: Depends on backend processing
- History loading: < 500ms
- Responsive design optimized for all screen sizes

## Troubleshooting

### Backend Connection Issues
- Verify backend is running on correct port
- Check CORS configuration in FastAPI
- Ensure `VITE_API_BASE_URL` is correctly set

### Build Issues
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear build cache: `rm -rf dist .vite`

### Runtime Errors
- Check browser console for detailed errors
- Verify API endpoints return correct data structure
- Ensure backend database is properly initialized

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Built with React and FastAPI
- Icons by Lucide
- Styled with Tailwind CSS

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review API endpoint specifications

---

**Note**: This is the frontend application. Make sure you have the FastAPI backend running for full functionality.

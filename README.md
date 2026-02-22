# Note App - Django & React

A full-stack note-taking application built with Django REST Framework and React with Vite.

## Features

- Create, read, update, and delete notes
- Clean and responsive UI
- Real-time note management
- Built with modern web technologies

## Project Structure

```
├── backend/          # Django REST API
│   ├── core/        # Django project settings
│   ├── notes/       # Notes app with models and serializers
│   └── manage.py    # Django management script
└── frontend/        # React + Vite frontend
    ├── src/         # React components and pages
    └── package.json # Node dependencies
```

## Prerequisites

- Python 3.10+
- Node.js 16+
- npm or yarn

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows
   venv\Scripts\activate
   # On macOS/Linux
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run migrations:
   ```bash
   python manage.py migrate
   ```

5. Start the development server:
   ```bash
   python manage.py runserver
   ```

The API will be available at `http://localhost:8000/`

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173/`

## API Endpoints

- `GET /api/notes/` - Get all notes
- `POST /api/notes/` - Create a new note
- `GET /api/notes/{id}/` - Get a specific note
- `PUT /api/notes/{id}/` - Update a note
- `DELETE /api/notes/{id}/` - Delete a note

## Building for Production

### Backend
```bash
python manage.py collectstatic
```

### Frontend
```bash
npm run build
```

## Technologies Used

### Backend
- Django 6.0.2
- Django REST Framework 3.14.0
- Django CORS Headers 4.3.1

### Frontend
- React 19.2.0
- React Router 7.13.0
- Vite 7.3.1
- Axios 1.13.5
- Lucide React Icons 0.575.0

## License

MIT

## Contributing

Feel free to submit pull requests with improvements.

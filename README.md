# Psychologist Management System

This project is a psychologist management system built with FastAPI for the backend and HTML, CSS, and TypeScript for the frontend. It uses SQLite as the database for storing data related to psychologists and appointments.

## Project Structure

- **backend/**: Contains the FastAPI application.
  - **app/**: Main application code.
    - **main.py**: Entry point of the FastAPI application.
    - **models.py**: Database models for patients and appointments.
    - **schemas.py**: Pydantic schemas for data validation.
    - **database.py**: Database connection and session management.
    - **routes/**: Contains route definitions.
      - **psychologists.py**: CRUD operations for psychologists.
      - **appointments.py**: CRUD operations for appointments.
  - **requirements.txt**: Lists backend dependencies.
  - **.env**: Environment variables for configuration.

- **frontend/**: Contains the frontend application.
  - **index.html**: Main HTML file.
  - **styles/**: Contains CSS styles.
    - **main.css**: Styles for the frontend.
  - **scripts/**: Contains TypeScript files.
    - **main.ts**: Main TypeScript file for user interactions.
    - **api.ts**: Functions for API calls.

## Installation

1. Clone the repository.
2. Navigate to the backend directory.
3. Create a virtual environment:
   ```
   python -m venv venv
   ```
4. Activate the virtual environment:
   - On Windows:
     ```
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```
     source venv/bin/activate
     ```
5. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

## Running the Application

1. Start the FastAPI server:
   ```
   uvicorn app.main:app --reload
   ```
2. Open `index.html` in a web browser to access the frontend.

## License

This project is licensed under the MIT License.
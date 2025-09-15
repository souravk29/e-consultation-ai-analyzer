# E-Consultation AI Analyzer

This project is a web-based AI tool for the Ministry of Corporate Affairs (MoCA) to analyze public comments on draft legislations. It leverages Natural Language Processing (NLP) to provide deep insights, including sentiment analysis, topic modeling, and interactive visualizations.

## Project for Hackathon

This project is designed to address the problem statement from the Ministry of Corporate Affairs concerning the analysis of a high volume of comments from the eConsultation module.

### Features

- **Sentiment Analysis:** Analyze the sentiment of each comment (Positive, Negative, Neutral).
- **Aspect-Based Sentiment Analysis:** Identify sentiment towards specific clauses or topics within the comments.
- **Topic Modeling:** Automatically discover and group the main themes of discussion.
- **Interactive Dashboard:** A rich user interface to filter, search, and visualize the analyzed data.
- **Clause Hotspot Analysis:** Visualize which legal clauses receive the most feedback.
- **Executive Summary Generation:** Automatically create a high-level summary of the overall feedback.

### Tech Stack

- **Backend:** Python, FastAPI, spaCy, Transformers
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts
- **Database:** (Optional) SQLite/PostgreSQL for storing comments and analysis results.

### Project Structure

The project is organized into two main parts:

- `backend/`: The Python FastAPI application that serves the AI models and data via a REST API.
- `frontend/`: The React-based user interface for the interactive dashboard.

### Getting Started

#### Backend

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Create a virtual environment and activate it:
    ```bash
    python -m venv venv
    source venv/bin/activate # On Windows: venv\Scripts\activate
    ```
3.  Install the required dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Download the spaCy model:
    ```bash
    python -m spacy download en_core_web_sm
    ```
5.  Run the FastAPI server:
    ```bash
    uvicorn app.main:app --reload
    ```
    The backend will be available at `http://127.0.0.1:8000`.

#### Frontend

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
    The frontend will be available at `http://localhost:5173`.
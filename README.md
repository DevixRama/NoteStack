# NoteStack Project

A simple full-stack Notepad application that allows users to create, view, and manage notes. Built as a learning exercise to practice modern web development and understand frontend-backend integration.

## Project Overview
The Notepad app has two main parts:

- **Frontend**: Built with React and Vite, offering a fast, interactive interface for managing notes. Communicates with the backend via HTTP requests using Axios, following the REST API pattern.  
- **Backend**: Built with Node.js and Express, connecting to a MongoDB database to store and retrieve notes. Handles all data operations and provides API endpoints for the frontend.

## Technologies Used

### Frontend
- **React** – UI and state management  
- **Vite** – Fast development and build tooling  
- **CSS** – Styling  
- **Axios** – HTTP requests to the backend REST API  

### Backend
- **Node.js** – JavaScript runtime for the server  
- **Express** – Web framework for API routes and middleware  
- **MongoDB** – NoSQL database for storing notes  

## Features & Learning Outcomes
- Full-stack CRUD (Create, Read, Update, Delete) functionality  
- Project structure setup for frontend and backend  
- RESTful API endpoints connected to MongoDB  
- Responsive React UI interacting with the backend  
- Dependency management, configuration, and running scripts  

### Knowledge Gained
- Frontend-backend communication via REST APIs  
- Structuring a full-stack project  
- Basics of deploying and running web applications  

## How to Run

1. **Backend**:  
   ```bash
   cd backend
   npm install
   node app.js

2. **Frontend**: 
cd frontend
npm install
npm run dev

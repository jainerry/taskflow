# TaskFlow

A modern full-stack task management application built with React, TypeScript, Laravel, MySQL, and Tailwind CSS.

TaskFlow is designed to help users organize their daily tasks, track progress, and improve productivity through a clean and intuitive interface.

## Project Status

🚧 Currently under active development.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React

### Backend

- PHP 8.4
- Laravel 12
- MySQL
- Eloquent ORM

### Development Tools

- Visual Studio Code
- Git and GitHub
- Composer
- npm
- WampServer
- DBeaver

## Features

### Implemented

- Basic task management interface
- Responsive user interface
- Task creation and deletion using React state
- Task completion tracking
- Dynamic task statistics
- Laravel backend setup
- MySQL database configuration

### Planned

- REST API integration
- Persistent database storage
- User registration and authentication
- Laravel Sanctum authentication
- Task editing
- Task priorities
- Due dates and deadlines
- Task categories
- Search and filtering
- Dashboard and analytics
- Automated testing

## Project Structure

```text
taskflow/
├── backend/     # Laravel REST API
├── frontend/    # React + TypeScript application
├── .gitignore
└── README.md
```

## Getting Started

### Backend Setup

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Create a MySQL database named `taskflow` and configure the database credentials in the backend `.env` file.

```bash
php artisan migrate
php artisan serve
```

Backend URL: http://localhost:8000

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## Project Objectives

This project demonstrates modern full-stack application development, reusable React components, TypeScript type safety, REST API architecture, database management, and clean software development practices.

## Author

**Jainerry Olediana**

Full-Stack Web Developer

## License

License to be determined.

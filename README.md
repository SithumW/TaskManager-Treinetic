# Task Manager Application

A full-stack Task Management application built with **Spring Boot** (Backend) and **Angular** (Frontend), featuring user authentication with JWT and containerized deployment using Docker. The project is developed by SithumW, for the assignment provided by the Treinet. 

## Features

- User Registration and Login
- JWT-based Authentication
- Task Management (Create, Read, Update, Delete)
- Task Filtering (To Do, In Progress, Done)
- Task Details Dialog with Material Design
- Real-time Success and Error Messages
- Responsive UI with Bootstrap Styling
- Database Auto-schema Generation (Hibernate)

---

## Screenshots

### Login Page
![Login Page](screenshots/loginPage.png)

### Sign Up Page
![Sign Up Page](screenshots/SignUp.png)

### Task List (Initial)
![Task List Initial](screenshots/TaskList_Initial.png)

### Task List with Tasks
![Task List with Tasks](screenshots/TaskList_TasksAdded.png)

### Add New Task
![Add Task](screenshots/AddTask.png)

### Edit Task
![Edit Task](screenshots/EditTask.png)

---

## Quick Start (Using Docker - Recommended)

This is the easiest way to run the entire application with one command:

### Prerequisites
Ensure Docker and Docker Compose are installed and running.

### Run the Application

```bash
# Navigate to the project root
cd d:\Projects\TaskManager

# Start all services (MySQL, Backend, Frontend, PHPMyAdmin)
docker compose up --build

# OR run in background
docker compose up --build -d
```

### Access the Application

| Service | URL | Credentials |
|---------|-----|-------------|
| Frontend (Angular) | http://localhost:4200 | Any registered account |
| Backend API | http://localhost:8081 | N/A |
| Database Admin (PHPMyAdmin) | http://localhost:8080 | **Host:** mysql<br>**User:** sithumw<br>**Password:** sithumw<br>**Database:** mydatabase |
| MySQL | localhost:3307 | **User:** sithumw<br>**Password:** sithumw |

### Stop the Application

```bash
docker compose down

# To remove volumes (delete database data)
docker compose down -v
```

---

## Project Structure

```
TaskManager/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/TaskManagerBackend/
│   │   │   │   ├── controller/      # REST API endpoints
│   │   │   │   ├── service/         # Business logic
│   │   │   │   ├── model/           # JPA entities
│   │   │   │   ├── repository/      # Database access
│   │   │   │   ├── Security/        # JWT & Security configs
│   │   │   │   └── configuration/   # Spring configs
│   │   │   └── resources/
│   │   │       ├── application.properties        # Local config
│   │   │       └── application-docker.properties # Docker config
│   │   └── test/
│   ├── pom.xml                      # Maven dependencies
│   ├── Dockerfile                   # Backend container setup
│   └── mvnw / mvnw.cmd             # Maven wrapper
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/          # Angular components
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   ├── task-form/
│   │   │   │   └── task-list/
│   │   │   ├── services/            # API services
│   │   │   ├── guards/              # Auth guards
│   │   │   ├── interceptors/        # HTTP interceptors
│   │   │   └── models/              # TypeScript models
│   │   └── index.html
│   ├── angular.json                 # Angular config
│   ├── package.json                 # NPM dependencies
│   ├── Dockerfile                   # Frontend container setup
│   └── nginx.conf                   # Nginx configuration
│
├── docker-compose.yml               # Orchestration
└── README.md                        # This file
```

---

## Prerequisites

### For Local Development:
- **Java 17+** (for Backend)
- **Node.js 20+** and **npm** (for Frontend)
- **MySQL 8.0** (for Database)
- **Maven 3.6+** (for Backend build)

### For Docker (Recommended):
- **Docker** (21.0+)
- **Docker Compose** (2.0+)

---

## Installation & Setup

### Option 1: Manual Setup (Local Development)

If you prefer to run services locally without Docker:

#### Database Setup

1. **Install MySQL 8.0** (if not already installed)

2. **Create Database and User:**
   ```sql
   CREATE DATABASE mydatabase;
   CREATE USER 'sithumw'@'localhost' IDENTIFIED BY 'sithumw';
   GRANT ALL PRIVILEGES ON mydatabase.* TO 'sithumw'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. **Verify Connection:**
   ```bash
   mysql -h localhost -P 3307 -u sithumw -p mydatabase
   # Password: sithumw
   ```

#### Backend Setup

1. **Navigate to Backend Directory:**
   ```bash
   cd backend
   ```

2. **Build the Project:**
   ```bash
   # Using Maven
   mvn clean install

   # OR on Windows
   mvnw.cmd clean install
   ```

3. **Run the Backend:**
   ```bash
   # Using Maven
   mvn spring-boot:run

   # OR using Java
   java -jar target/backend-0.0.1-SNAPSHOT.jar
   ```

4. **Verify Backend is Running:**
   ```
   Backend will be available at: http://localhost:8081
   ```

#### Frontend Setup

1. **Open a New Terminal and Navigate to Frontend Directory:**
   ```bash
   cd frontend
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Run the Development Server:**
   ```bash
   npm start

   # OR
   ng serve
   ```

4. **Access Frontend:**
   ```
   Frontend will be available at: http://localhost:4200
   ```

### Option 2: Docker Setup (Already Covered Above)

See "Quick Start" section for Docker deployment.

---

## Configuration

### Database Configuration

#### Docker Environment (Auto-configured)
- **Host:** mysql (internal Docker network)
- **Port:** 3306 (internal), 3307 (external)
- **Database:** mydatabase
- **User:** sithumw
- **Password:** sithumw

#### Local Environment
- **Host:** localhost
- **Port:** 3307
- **Database:** mydatabase
- **User:** sithumw
- **Password:** sithumw

#### Configuration Files

**Backend Local Configuration:**
- File: `backend/src/main/resources/application.properties`
- Database URL: `jdbc:mysql://localhost:3307/mydatabase`
- Username: `root`

**Backend Docker Configuration:**
- File: `backend/src/main/resources/application-docker.properties`
- Database URL: `jdbc:mysql://mysql:3306/mydatabase`
- Username: `sithumw`

The application automatically creates tables on first run using Hibernate JPA.

---

## API Endpoints & Usage

### Authentication Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and get JWT token |

### Task Endpoints (Requires Authentication)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |

---

## Authentication & Security

### Credentials
This project uses **JWT (JSON Web Tokens)** for secure access.

- **Default Test User:** `sithum` / `password1234` (Only if seeded)
- **JWT Header:** `Authorization: Bearer <your_token>`
- **Registration:** If no users exist, please use the Register page first.

### JWT Configuration
- **Token Expiration:** 24 hours
- **Token Storage:** Browser localStorage (Frontend)
- **Token Usage:** Automatically added to all API requests via Auth Interceptor
- **Security:** CORS enabled for localhost:4200, Stateless session policy

---

## Technology Stack

### Backend
- **Framework:** Spring Boot 3.x
- **Security:** Spring Security with JWT (JJWT)
- **ORM:** Hibernate JPA
- **Database:** MySQL 8.0
- **Build Tool:** Maven

### Frontend
- **Framework:** Angular 17+
- **Styling:** Bootstrap 5, Custom CSS
- **UI Components:** Angular Material
- **HTTP Client:** Angular HttpClient
- **Forms:** Reactive Forms
- **State Management:** RxJS Observables

### DevOps
- **Containerization:** Docker
- **Orchestration:** Docker Compose
- **Web Server:** Nginx (for Frontend)
- **Database Admin:** PHPMyAdmin

---

## License

This project is licensed under the **MIT License** 
For more information, visit [MIT License](https://opensource.org/licenses/MIT)

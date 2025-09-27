# **Employee Data Management System**

This is a full-stack CRUD (Create, Read, Update, Delete) application designed to manage a list of employees. It features a modern backend built with NestJS and a dynamic, single-file frontend using React.

## **Features**

* **Full CRUD Operations:** Create, read, update, and delete employees seamlessly.  
* **Modern UI:** A clean and responsive user interface built with React and styled with Tailwind CSS.  
* **Search Functionality:** Instantly filter employees by name.  
* **Form Validation:** Client-side validation to ensure data integrity before submission.  
  
* **RESTful API:** A well-structured backend API built with NestJS.  
* **Persistent Storage:** Employee data is stored in a PostgreSQL database, managed with TypeORM.

## **Tech Stack**

* **Backend:**  
  * [NestJS](https://nestjs.com/) \- A progressive Node.js framework.  
  * [TypeORM](https://typeorm.io/) \- An ORM for TypeScript and JavaScript.  
  * [PostgreSQL](https://www.postgresql.org/) \- A powerful, open-source object-relational database system.  
* **Frontend:**  
  * [React](https://reactjs.org/) \- A JavaScript library for building user interfaces.  
  * [Tailwind CSS](https://tailwindcss.com/) \- A utility-first CSS framework.  
  * [Lucide Icons](https://lucide.dev/) \- Beautiful and consistent open-source icons.

## **Prerequisites**

Before you begin, ensure you have the following installed on your system:

* [Node.js](https://nodejs.org/en/) (v16 or later recommended)  
* [npm](https://www.npmjs.com/) (comes with Node.js)  
* [PostgreSQL](https://www.postgresql.org/download/)

## **Setup and Installation**

Follow these steps to get the project up and running on your local machine.

### **1\. Backend Setup**

1. **Navigate to the backend directory:**  
   cd backend

2. **Install dependencies:**  
   npm install

3. **Set up the database connection:**  
   * Create a new file named .env in the backend directory.  
   * Copy the contents from .env.example into your new .env file.  
   * Update the .env file with your PostgreSQL database credentials.

   \# .env file  
     DB\_HOST=localhost  
     DB\_PORT=5433  
     DB\_USERNAME=your\_postgres\_user  
     DB\_PASSWORD=your\_postgres\_password  
     DB\_DATABASE=employee\_db

   * Ensure you have created a database with the name you specified (e.g., employee\_db) in your PostgreSQL instance.  
4. **Run the backend server:**  
   npm run start:dev

   The server will start in watch mode on http://localhost:3000.

### **2\. Frontend Setup**

The frontend is a self-contained HTML file that requires no build step.

1. **Ensure the Backend is Running:** Before starting the frontend, make sure the backend server is running on http://localhost:3000.  
2. **Navigate to the Frontend directory:**  
   cd frontend
3. **Install Dependencies:**  
   npm install 
4. **Run Frontend:**  
   npm run dev

## **API Endpoints**

The backend provides the following RESTful API endpoints:

| Method | Endpoint | Description |
| :---- | :---- | :---- |
| GET | /employee | Get all employees |
| GET | /employee/:id | Get a single employee by ID |
| POST | /employee | Create a new employee |
| PATCH | /employee/:id | Update an existing employee |
| DELETE | /employee/:id | Delete an employee |

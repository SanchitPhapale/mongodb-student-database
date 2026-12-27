# 🎓 MongoDB Student Database – DBMS College Project

A web-based **Student Database Management System** developed as a college DBMS project to demonstrate how website data is collected, processed, and stored in a MongoDB database.

🌐 **Live Website:** https://mongodb-student-database.onrender.com/

---

## 📌 About the Project

MongoDB Student Database is a web application designed to demonstrate the integration of a website with a NoSQL database.

The application allows users to enter student information through a website form. The submitted information is transferred to the backend, processed by the server, and stored in MongoDB.

This project demonstrates the practical implementation of database connectivity, data insertion, data retrieval, and database management using MongoDB.

## ✨ Features

- 📝 **Student Data Entry:** Enter student information through a web form.
- 💾 **MongoDB Integration:** Store student information in a MongoDB database.
- 📋 **Data Retrieval:** Retrieve previously stored student records.
- 🔄 **Database Operations:** Demonstrate database interaction through the application.
- 🌐 **Web-Based Application:** Access the system through a browser.
- ⚡ **Backend Processing:** Process submitted data through the server.
- 📱 **User-Friendly Interface:** Simple interface for managing student information.
- ☁️ **Cloud Deployment:** Hosted online using Render.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Website styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend server and API |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling (if used) |
| Render | Application hosting |

*The exact technology stack should be verified against the project source code.*

---

## 🔄 How Website Data Is Stored in MongoDB

The project demonstrates how data travels from the frontend website to the database.

### Data Flow

```text
        USER
          |
          v
   WEBSITE FORM
          |
          v
   JAVASCRIPT
          |
          v
    HTTP REQUEST
          |
          v
   NODE.JS + EXPRESS
          |
          v
     MONGODB
          |
          v
   DATA STORED
          |
          v
   RESPONSE TO WEBSITE
```

### Step-by-Step Working

**1. User Input**

The user enters student information into the website form.

**2. Frontend Processing**

JavaScript collects the entered information and prepares it for submission.

**3. HTTP Request**

The frontend sends the information to the backend using an HTTP request, typically through the Fetch API.

**4. Backend Processing**

Node.js and Express.js receive the request and process the submitted information.

**5. Database Connection**

The backend connects to MongoDB using a database connection.

**6. Data Storage**

MongoDB stores the student information as a document inside a collection.

**7. Response**

The backend sends a response to the website indicating whether the operation was successful.

---

## 🗄️ Understanding MongoDB Database Structure

MongoDB is a NoSQL document-oriented database.

Its data is organized using databases, collections, and documents.

Example:

```text
MongoDB
   |
   └── StudentDatabase
          |
          └── students (Collection)
                  |
                  ├── Document 1
                  ├── Document 2
                  └── Document 3
```

### Example Student Document

```json
{
  "name": "Rahul Patil",
  "rollNumber": 41,
  "course": "Computer Engineering",
  "semester": 4,
  "email": "rahul@example.com"
}
```

Each student record is stored as an individual document in the MongoDB collection.

---

## 🎯 Project Objectives

- Understand the fundamentals of DBMS.
- Learn how MongoDB stores data.
- Understand NoSQL database architecture.
- Connect a website with a backend server.
- Implement frontend-to-backend communication.
- Understand how data is inserted and retrieved.
- Explore practical database connectivity.
- Demonstrate real-world database integration.

## 🚀 Live Project

Visit the deployed application:

**https://mongodb-student-database.onrender.com/**

## 💻 Local Installation

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd mongodb-student-database
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file and configure the MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

Never upload your real database credentials or `.env` file to GitHub.

### 5. Start the Server

```bash
npm start
```

Open the local application in your browser using the address configured by the project.

---

## 📚 DBMS Concepts Demonstrated

- NoSQL Database
- MongoDB Architecture
- Database and Collection
- Documents and Fields
- Database Connectivity
- Data Insertion
- Data Retrieval
- CRUD Operations
- Client-Server Architecture
- Backend Database Integration

## 🤝 Contributions

Suggestions, improvements, and bug reports are welcome.

## 👨‍💻 Developer

**Developed by Sanchit Phapale**

Personal Developer Brand: **SanchitBuilds.com**

## 📜 License

Specify the appropriate license before redistributing or reusing this project's source code.

---

**MongoDB Student Database – Connecting Websites with Databases. 🎓**

*College DBMS Project*

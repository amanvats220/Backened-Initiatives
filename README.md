# 🚀 Simple Node.js Data API

A basic backend project built using **Node.js** and **Express.js** that serves a simple home route and a JSON API endpoint.

This project demonstrates how to:
- Create a server using Express
- Handle routes
- Send JSON responses
- Run a backend server on localhost

---

## 📌 Features

- ✅ Express server setup
- ✅ Home route (`/`)
- ✅ JSON API endpoint (`/data`)
- ✅ Static in-memory data
- ✅ Runs on port 3000

---

🛠️ Tech Stack
Node.js

Express.js

JavaScript

REST API


📂 Project Structure

project-folder/


├── node_modules/

├── package.json

├── package-lock.json

└── index.js

⚙️ Installation & Setup

Follow these steps to run the project locally:

1️⃣ Clone the repository
git clone https://github.com/amanvats220/Backened-Initiatives.git

2️⃣ Navigate to project folder
cd Backened-Initiatives

3️⃣ Install dependencies
npm install

4️⃣ Run the server
node index.js
OR (if using nodemon)

nodemon index.js

🌐 API Endpoints
Method	Route	Description

GET	/	Returns simple text

GET	/data	Returns JSON data

## 🖥️ Output

### 🔹 Home Route (`/`)
When you open: http://localhost:3000/

It displays:


It returns JSON data:

```json
[
  { "id": 1, "name": "Aman Vats", "age": 20 },
  { "id": 2, "name": "Akshit Vats", "age": 19 },
  { "id": 3, "name": "Aksh Chauhan", "age": 19 },
  { "id": 4, "name": "Aakti Chauhan", "age": 18 }
]


```

## 🎯 Learning Purpose


-This project was built to understand:

-How Express works

-How APIs send JSON responses

-How to structure a basic backend project

-How to run a server on localhost

## 🚀 Future Improvements

*Add POST request support

*Connect to MongoDB

*Add CRUD operations

*Add frontend UI

*Deploy on Render / Railway

### 👨‍💻 Author 
------------------------------------------------------------------------------------------------------------------------------------

Aman Vats

B.Tech CSE Student

Aspiring Full Stack Developer 🚀


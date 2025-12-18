# 📝 ToDo API (Node.js + Express + MongoDB)

A clean, beginner-to-intermediate level **RESTful ToDo API** built using **Node.js, Express, and MongoDB (Mongoose)**.
This project follows proper **MVC structure**, environment configuration, and Git best practices — suitable for **learning, interviews, and portfolio use**.

---

## 🚀 Features

* Create a new ToDo
* Get all ToDos
* Update an existing ToDo
* Delete a ToDo
* MongoDB database connection using Mongoose
* Environment variables support using `.env`
* Clean project structure (config, controllers, models, routes)

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose ODM)
* **Tools:** Git, GitHub, VS Code
* **API Testing:** Postman / Thunder Client

---

## 📂 Project Structure

```
ToDo/
│
├── config/
│   └── database.js        # MongoDB connection
│
├── controller/
│   ├── createTodo.js
│   ├── getTodo.js
│   ├── updateTodo.js
│   └── deleteTodo.js
│
├── models/
│   └── Todo.js            # Mongoose schema
│
├── routes/
│   └── todoRoutes.js      # API routes
│
├── .env                   # Environment variables
├── .gitignore
├── index.js               # Entry point
├── package.json
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
```

> ⚠️ **Do not push `.env` to GitHub** (already ignored in `.gitignore`).

---

## ▶️ Installation & Setup

1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/todo-api.git
```

2️⃣ Navigate to the project folder

```bash
cd ToDo
```

3️⃣ Install dependencies

```bash
npm install
```

4️⃣ Start the server

```bash
npm run dev
```

Server will run at:

```
http://localhost:5000
```

---

## 📌 API Endpoints

### ➕ Create ToDo

`POST /api/v1/todo`

**Body:**

```json
{
  "title": "Learn Git",
  "description": "Practice Git daily"
}
```

---

### 📥 Get All ToDos

`GET /api/v1/todo`

---

### ✏️ Update ToDo

`PUT /api/v1/todo/:id`

**Body:**

```json
{
  "title": "Learn Git & GitHub"
}
```

---

### ❌ Delete ToDo

`DELETE /api/v1/todo/:id`

---

## ✅ Best Practices Used

* MVC folder structure
* Proper error handling
* Environment variable security
* Clean and readable code
* Git ignore for sensitive files

---

## 🎯 Future Improvements

* User authentication (JWT)
* Pagination & filtering
* Status (completed / pending)
* Frontend using React
* Deployment (Render / Railway)

---

## 🤝 Contribution

Contributions are welcome! Feel free to fork this repository and submit a pull request.

---

## 📄 License

This project is open-source and available under the **MIT License**.

---

## 👨‍💻 Author

**Aryan Mishra**
Backend Developer | MERN Stack

> *"Build small. Build clean. Build consistently."*

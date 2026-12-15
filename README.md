# Student Task Manager

React + Vite frontend, Node.js + Express backend, MySQL database.

## You need
- [Node.js](https://nodejs.org) (current LTS version)
- [XAMPP](https://www.apachefriends.org)
- VS Code (and Postman for API testing)

## 1. Database (XAMPP)
1. In the XAMPP Control Panel, start **Apache** and **MySQL**.
2. Open http://localhost/phpmyadmin and click the **SQL** tab.
3. Paste everything from `database/schema.sql` and click **Go**.

Run it only once, or the sample tasks are added again.

## 2. Run in VS Code
Choose **File > Open Folder** and select `student-task-manager`.

Terminal 1 (**Terminal > New Terminal**):

    cd backend
    npm install
    npm run dev

Terminal 2 (click **+** in the terminal panel):

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173. Keep both terminals running.

### If something goes wrong
| Problem | Fix |
|---|---|
| "running scripts is disabled" (Windows) | In the terminal drop-down, choose **Command Prompt** instead of PowerShell |
| "Something went wrong on the server" | Start MySQL in XAMPP, run `schema.sql`, check `backend/.env` |
| XAMPP MySQL uses port 3307 or has a password | Edit `DB_PORT` or `DB_PASSWORD` in `backend/.env`, then restart the backend |
| "Port 5173 is already in use" | Close the other terminal running the frontend |

## 3. Environment variables
The `.env` files are already set up for a default XAMPP install.

| File | Variable | Local value |
|---|---|---|
| backend/.env | PORT | 5000 |
| | DB_HOST | localhost |
| | DB_PORT | 3306 |
| | DB_USER | root |
| | DB_PASSWORD | (empty) |
| | DB_NAME | student_task_manager |
| | DB_SSL | false |
| | CLIENT_URL | http://localhost:5173 |
| frontend/.env | VITE_API_URL | http://localhost:5000/api |

## 4. Postman testing
In Postman, click **Import** and choose `postman/StudentTaskManager.postman_collection.json`.
Run the requests in order, or run the whole collection. "Create task" saves the new id for the next requests.

Base URL: `http://localhost:5000/api`

Request body for POST and PUT (PUT needs every field, or missing ones reset to defaults):

```json
{
  "title": "Practice coding",
  "description": "Solve 5 array problems",
  "priority": "High",
  "status": "Pending",
  "due_date": "2026-12-20"
}
```

| Request | Expected response |
|---|---|
| GET /tasks | 200, array of tasks |
| GET /tasks/1 | 200, one task |
| POST /tasks (body above) | 201, the new task with `id` and `created_at` |
| PUT /tasks/:id (status "Completed") | 200, the updated task |
| DELETE /tasks/:id (no body) | 200, `{"message":"Task deleted successfully"}` |

A task looks like this:

```json
{
  "id": 6,
  "title": "Practice coding",
  "description": "Solve 5 array problems",
  "priority": "High",
  "status": "Pending",
  "due_date": "2026-12-20",
  "created_at": "2026-12-14 14:46:46"
}
```

### Invalid input
| Request | Body | Expected response |
|---|---|---|
| POST /tasks | `{}` | 400 `{"errors":["Title is required"]}` |
| POST /tasks | `{"title":"","priority":"Urgent","status":"Done","due_date":"2026-02-30"}` | 400 with four error messages |
| POST /tasks | `{ "title": "Test", }` | 400 `{"error":"Invalid JSON in request body"}` |
| GET /tasks/abc | none | 400 `{"error":"Task id must be a positive integer"}` |
| GET, PUT or DELETE /tasks/99999 | valid body for PUT | 404 `{"error":"Task not found"}` |

## 5. Push to GitHub
Create an empty repository on GitHub (no README), then run this in the `student-task-manager` folder:

    git init
    git add .
    git commit -m "Student Task Manager"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/student-task-manager.git
    git push -u origin main

The `.env` files are ignored, so your passwords are not uploaded.

## 6. Move the database online
Vercel cannot reach XAMPP on your computer, so use a hosted database. These steps use TiDB Cloud Starter, which is MySQL-compatible.

1. Sign up at https://tidbcloud.com and create a Starter instance (check the current free limits).
2. Open its **SQL Editor**, paste `database/schema.sql` and run it.
3. To copy your own tasks too: in phpMyAdmin select the `tasks` table, click **Export**, and run the `INSERT` statements from that file online. Delete the sample rows first (`DELETE FROM student_task_manager.tasks;`) to avoid duplicate ids.
4. Click **Connect** (connection type **Public**) and note the host, user and password. The port is 4000.

## 7. Deploy on Vercel
Create **two** Vercel projects from the same GitHub repository. No `vercel.json` is needed: Vercel detects Express and Vite.

### Backend
Import the repository, set **Root Directory** to `backend`, add these variables and deploy:

| Variable | Value |
|---|---|
| DB_HOST | host from TiDB |
| DB_PORT | 4000 |
| DB_USER | user from TiDB |
| DB_PASSWORD | password from TiDB |
| DB_NAME | student_task_manager |
| DB_SSL | true |
| CLIENT_URL | your frontend URL (add after the next step) |

Test: `https://YOUR-BACKEND.vercel.app/api/tasks`

### Frontend
Import the repository again, set **Root Directory** to `frontend`, add this variable and deploy:

| Variable | Value |
|---|---|
| VITE_API_URL | `https://YOUR-BACKEND.vercel.app/api` |

### Connect them
Set the backend's `CLIENT_URL` to the frontend URL (`https://YOUR-FRONTEND.vercel.app`, no `/` at the end), then **redeploy** the backend. Variable changes only apply after a redeploy.

**Note:** this app has no login, so anyone who knows the backend URL can change or delete tasks. Do not store private information in it.

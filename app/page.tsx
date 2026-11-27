
"use client";

import { useState, useEffect } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskInput, setTaskInput] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [toast, setToast] = useState("");

  // Load tasks from Local Storage after mounting
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedTasks = localStorage.getItem("todo-tasks");

        if (savedTasks) {
          setTasks(JSON.parse(savedTasks) as Task[]);
        }
      } catch (error) {
        console.log("Error loading tasks:", error);
      }

      setIsLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // Save tasks to Local Storage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        "todo-tasks",
        JSON.stringify(tasks)
      );
    }
  }, [tasks, isLoaded]);

  // Show popup notification
  function showToast(message: string) {
    setToast(message);

    window.setTimeout(() => {
      setToast("");
    }, 2500);
  }

  // Add a new task
  function addTask() {
    if (taskInput.trim() === "") {
      showToast("Please enter a task!");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: taskInput.trim(),
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTaskInput("");

    showToast("Task Added Successfully!");
  }

  // Complete or uncomplete a task
  function toggleTask(id: number) {
    const selectedTask = tasks.find(
      (task) => task.id === id
    );

    if (!selectedTask) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );

    showToast(
      selectedTask.completed
        ? "Task Marked as Pending!"
        : "Task Completed Successfully!"
    );
  }

  // Delete a task
  function deleteTask(id: number) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );

    showToast("Task Deleted Successfully!");
  }

  // Count completed tasks
  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <main className="container">

      {/* Popup Notification */}
      {toast && (
        <div className="toast">
          <span>✓</span>
          {toast}
        </div>
      )}

      <div className="todo-card">

        <h1>My To-Do List</h1>

        <p className="subtitle">
          Organize your day, one task at a time.
        </p>

        {/* Add Task Section */}
        <div className="input-section">

          <input
            type="text"
            placeholder="Enter your task..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />

          <button
            className="add-button"
            onClick={addTask}
          >
            Add Task
          </button>

        </div>

        {/* Task Information */}
        <div className="task-info">

          <span>My Tasks</span>

          <span className="task-count">
            {tasks.length} Tasks
          </span>

        </div>

        {/* Task List */}
        <div className="task-list">

          {!isLoaded ? (
            <p className="empty-message">
              Loading tasks...
            </p>
          ) : tasks.length === 0 ? (
            <p className="empty-message">
              No tasks yet. Add your first task!
            </p>
          ) : (
            tasks.map((task) => (

              <div
                className={`task-item ${
                  task.completed ? "completed" : ""
                }`}
                key={task.id}
              >

                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />

                <span>{task.title}</span>

                <button
                  className="delete-button"
                  onClick={() => deleteTask(task.id)}
                  aria-label="Delete task"
                  title="Delete task"
                >
                  🗑️
                </button>

              </div>

            ))
          )}

        </div>

        {/* Footer */}
        <p className="footer-text">
          {completedCount} of {tasks.length} tasks completed
        </p>

      </div>
    </main>
  );
}

"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@components";
import { FaRegEdit, FaTrash } from "react-icons/fa";

interface Task {
  id: number;
  title: string;
  description: string;
}

export default function TaskManager() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const { data, error } = await supabase.from("tasks").select("*").order("id", { ascending: false });
    if (error) console.error("Error fetching tasks:", error);
    else setTasks(data as Task[]);
  };

  const handleTask = async () => {
    if (!title || !description) return alert("Please fill all fields");

    if (isEditing && editId !== null) {
      const { error } = await supabase
        .from("tasks")
        .update({ title, description })
        .eq("id", editId);
      if (error) console.error("Error updating task:", error);
      setIsEditing(false);
      setEditId(null);
    } else {
      const { error } = await supabase
        .from("tasks")
        .insert([{ title, description }]);
      if (error) console.error("Error adding task:", error);
    }

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const editTask = (task: Task) => {
    setTitle(task.title);
    setDescription(task.description);
    setIsEditing(true);
    setEditId(task.id);
  };

  const deleteTask = async (id: number) => {
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) console.error("Error deleting task:", error);
    fetchTasks();
  };

  return (
    <section className="flex items-center justify-center min-h-screen">
      <div className="bg-gray-400 text-white flex flex-col items-center p-6 rounded-2xl shadow-lg min-w-[500px]">
        <h1 className="text-2xl font-bold mb-6 text-white">Task Manager (Supabase)</h1>

        {/* Input Fields */}
        <div className="flex flex-col gap-3 w-full">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-2 rounded bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
          />
          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="p-2 rounded bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
          ></textarea>

          <Button
            onClick={handleTask}
            className={`${
              isEditing
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
            } text-white font-semibold py-2 rounded`}
          >
            {isEditing ? "Update Task" : "Add Task"}
          </Button>
        </div>

        {/* Task List */}
        <div className="mt-4 w-full space-y-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between bg-gray-700 p-4 rounded-xl border border-gray-600 shadow-md"
            >
              <div>
                <h2 className="text-lg font-semibold">{task.title}</h2>
                <p className="text-gray-300 mt-1">{task.description}</p>
              </div>
              <div className="flex gap-2 mt-4">
                <Button
                  onClick={() => editTask(task)}
                  icon={<FaRegEdit />}
                  showLabel={false}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded"
                >
                  Edit
                </Button>

                <Button
                  onClick={() => deleteTask(task.id)}
                  icon={<FaTrash />}
                  showLabel={false}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold rounded"
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

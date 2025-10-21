"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddNote() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    if (!title || !content) {
      alert("Please fill in both title and content");
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      date: new Date().toLocaleDateString(),
    };

    const existingNotes = JSON.parse(localStorage.getItem("notes") || "[]");
    existingNotes.push(newNote);
    localStorage.setItem("notes", JSON.stringify(existingNotes));

    router.push("/");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-gray-700">Add New Note</h1>

        <input
          type="text"
          placeholder="Title"
          className="w-full p-3 border rounded-lg mb-3 text-gray-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note here..."
          className="w-full p-3 border rounded-lg h-40 mb-3 text-gray-500"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="flex justify-between">
          <button
            onClick={() => router.push("/")}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover hover:bg-gray-700"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-purple-700 text-white px-4 py-2 rounded-lg hover hover:bg-purple-800"
          >
            Save
          </button>
        </div>
      </div>
    </main>
  );
}

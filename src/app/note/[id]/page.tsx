"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
}

export default function NoteDetail() {
  const { id } = useParams();
  const router = useRouter();

  const [note, setNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Ambil note berdasarkan ID
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes") || "[]");
    const found = savedNotes.find((n: Note) => n.id === id);
    if (found) {
      setNote(found);
      setTitle(found.title);
      setContent(found.content);
    }
  }, [id]);

  // Simpan perubahan
  const handleSave = () => {
    if (!note) return;

    const updatedNote = { ...note, title, content };
    const notes = JSON.parse(localStorage.getItem("notes") || "[]");
    const updatedNotes = notes.map((n: Note) =>
      n.id === note.id ? updatedNote : n
    );

    localStorage.setItem("notes", JSON.stringify(updatedNotes));
    setNote(updatedNote);
    setIsEditing(false);
  };

  // Hapus note
  const handleDelete = () => {
    if (!confirm("Delete this note?")) return;

    const notes = JSON.parse(localStorage.getItem("notes") || "[]");
    const updatedNotes = notes.filter((n: Note) => n.id !== id);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));

    router.push("/");
  };

  if (!note) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Note not found</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => router.push("/")}
            className="text-gray-600 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg outline-1"
          >
            Back
          </button>

          <div className="flex gap-3">
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="text-white bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700"
              >
                Edit
              </button>
            )}
            <button
              onClick={handleDelete}
              className="text-gray-600 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg outline-1"
            >
              Delete
            </button>
          </div>
        </div>

        {isEditing ? (
          <>
            <input
              type="text"
              className="text-gray-500 w-full p-3 border rounded-lg mb-3"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="text-gray-500 w-full p-3 border rounded-lg h-40 mb-3"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <button
              onClick={handleSave}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
            >
              Save Changes
            </button>
          </>
        ) : (
          <>
            <h1 className="text-gray-600 text-2xl font-bold mb-2">
              {note.title}
            </h1>
            <p className="text-gray-500 text-sm mb-4">{note.date}</p>
            <p className="text-gray-700 whitespace-pre-wrap">{note.content}</p>
          </>
        )}
      </div>
    </main>
  );
}

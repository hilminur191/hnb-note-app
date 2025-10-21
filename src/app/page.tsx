"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
}

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");

  // Ambil data dari localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Hapus semua note
  const handleClearAll = () => {
    if (!confirm("Delete all notes?")) return;
    localStorage.removeItem("notes");
    setNotes([]);
  };

  // Filter berdasarkan search
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold text-gray-800">My Note</h1>

          <div className="flex gap-3">
            <Link
              href="/add"
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
            >
              Add Note
            </Link>
            {notes.length > 0 && (
              <button
                onClick={handleClearAll}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Search bar */}
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-gray-500 w-full p-3 border rounded-lg mb-6"
        />

        {/* List Notes */}
        {filteredNotes.length === 0 ? (
          <p className="text-gray-500 text-center">No notes found...</p>
        ) : (
          <div className="grid gap-4">
            <AnimatePresence>
              {filteredNotes.map((note) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={`/note/${note.id}`}
                    className="block p-4 bg-white rounded-xl shadow hover:shadow-md transition"
                  >
                    <h2 className="text-purple-400 text-xl font-semibold">
                      {note.title}
                    </h2>
                    <p className="text-gray-500 text-sm">{note.date}</p>
                    <p className="text-gray-700 mt-2 line-clamp-2">
                      {note.content}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
}

import { useState } from "react";
import { addBook } from "../../services/api";
const BookForm = ({ authors, onBookAdded }) => {
  const [title, setTitle] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [category, setCategory] = useState("");
  const [available, setAvailable] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim() || !authorId || !category.trim()) {
      return;
    }
    const bookData = {
      title,
      authorId,
      category,
      available,
    };
    try {
      setLoading(true);
      setError("");
      const addedBook = await addBook(bookData);
      console.log(addedBook);
      onBookAdded(addedBook);

      setTitle("");
      setAuthorId("");
      setCategory("");
      setAvailable(true);
    } catch (error) {
      setError("Failed to add book");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Add New Book</h2>

        <p className="mt-1 text-sm text-slate-500">
          Add a new book to your library.
        </p>
      </div>
      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <input
          type="text"
          placeholder="Book title"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        <select
          value={authorId}
          required
          onChange={(event) => setAuthorId(event.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value="">Select Author</option>

          {authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Category"
          required
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        <select
          value={available ? "true" : "false"}
          required
          onChange={(event) => setAvailable(event.target.value === "true")}
          className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value="true">Available</option>
          <option value="false">Borrowed</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 md:col-span-2"
        >
          {loading ? "Adding..." : "Add Book"}
        </button>
      </form>
    </div>
  );
};

export default BookForm;

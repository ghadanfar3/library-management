import { useEffect, useState } from "react";
import { updateBook } from "../../services/api";
import ConfirmModal from "../common/ConfirmModal";
const BookItem = ({ book, authorName, authors, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(book.title);
  const [authorId, setAuthorId] = useState(book.authorId);
  const [category, setCategory] = useState(book.category);
  const [available, setAvailable] = useState(book.available);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  useEffect(() => {
    setTitle(book.title);
    setAuthorId(book.authorId);
    setCategory(book.category);
    setAvailable(book.available);
  }, [book]);

  const handleSave = async () => {
    const updatedBook = {
      ...book,
      title,
      authorId,
      category,
      available,
    };
    try {
      setLoading(true);
      setError("");
      const data = await updateBook(book.id, updatedBook);

      onUpdate(data);
      setEditing(false);
    } catch (error) {
      setError("Failed to add book");
    } finally {
      setLoading(false);
    }
  };
  //delete
  const handleDelete = async () => {
    try {
      setDeleting(true);
      setDeleteError("");

      await onDelete(book.id);
    } catch (error) {
      setDeleteError("Failed to delete book");
    } finally {
      setDeleting(false);
    }
  };
  if (editing) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm">
        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}
        <div className="grid gap-3">
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-2"
          />

          <select
            value={authorId}
            onChange={(event) => setAuthorId(event.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-2"
          >
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-2"
          />

          <select
            value={available}
            onChange={(event) => setAvailable(event.target.value === "true")}
            className="rounded-lg border border-slate-300 px-4 py-2"
          >
            <option value="true">Available</option>
            <option value="false">Borrowed</option>
          </select>

          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={loading}
              className="rounded-lg bg-green-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              onClick={() => setEditing(false)}
              className="rounded-lg bg-slate-400 px-4 py-2 text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex-1">
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900">{book.title}</h2>

          <span
            className={
              book.available
                ? "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700"
                : "rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700"
            }
          >
            {book.available ? "Available" : "Borrowed"}
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Author
            </p>

            <p className="mt-1 font-medium text-slate-700">{authorName}</p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Category
            </p>

            <p className="mt-1 font-medium text-slate-700">{book.category}</p>
          </div>
        </div>
      </div>
      {deleteError && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {deleteError}
        </p>
      )}
      <div className="mt-6 flex gap-2">
        <button
          onClick={() => setEditing(true)}
          className="flex-1 rounded-lg bg-yellow-500 px-4 py-2 font-medium text-white transition hover:bg-yellow-600"
        >
          Edit
        </button>

        <button
          onClick={() => setShowDeleteModal(true)}
          className="flex-1 rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700"
        >
          Delete
        </button>
      </div>
      {showDeleteModal && (
        <ConfirmModal
          title="Delete Book"
          message={`Are you sure you want to delete "${book.title}"?`}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(false)}
          loading={deleting}
        />
      )}
    </div>
  );
};

export default BookItem;

import { useState } from "react";
import { addBorrow, updateBook } from "../../services/api";
const BorrowForm = ({ books, onBorrowAdded }) => {
  const [bookId, setBookId] = useState("");
  const [borrowerName, setBorrowerName] = useState("");
  const [borrowDate, setBorrowDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!bookId || !borrowerName.trim() || !borrowDate) {
      return;
    }
    const borrowData = {
      bookId,
      borrowerName,
      borrowDate,
      returnDate: "",
    };
    try {
      setLoading(true);
      setError("");
      const newBorrow = await addBorrow(borrowData);
      const selectedBook = books.find((book) => book.id === bookId);
      await updateBook(bookId, {
        ...selectedBook,
        available: false,
      });
      onBorrowAdded(newBorrow);
      setBookId("");
      setBorrowerName("");
      setBorrowDate("");
    } catch (error) {
      setError("Failed to load borrows");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Borrow a Book</h2>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <select
          value={bookId}
          required
          onChange={(event) => setBookId(event.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-3"
        >
          <option value="">Select Book</option>

          {books
            .filter((book) => book.available)
            .map((book) => (
              <option key={book.id} value={book.id}>
                {book.title}
              </option>
            ))}
        </select>

        <input
          type="text"
          placeholder="Borrower name"
          value={borrowerName}
          required
          onChange={(event) => setBorrowerName(event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3"
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Borrow Date
          </label>

          <input
            type="date"
            required
            value={borrowDate}
            onChange={(event) => setBorrowDate(event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 md:col-span-2"
        >
          {loading ? "Borrowing..." : "Borrow Book"}
        </button>
      </form>
    </div>
  );
};

export default BorrowForm;

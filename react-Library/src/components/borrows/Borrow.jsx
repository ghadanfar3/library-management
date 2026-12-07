import { useEffect, useState } from "react";
import {
  getBorrows,
  getBooks,
  updateBook,
  updateBorrow,
} from "../../services/api";
import Loading from "../common/Loading";
import ErrorMessage from "../common/ErrorMessage";
import BorrowForm from "./BorrowForm";

const Borrow = () => {
  const [borrows, setBorrows] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const borrowData = await getBorrows();
        const bookData = await getBooks();
        setBorrows(borrowData);
        setBooks(bookData);
      } catch (error) {
        setError("Failed to load borrows");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  const handleBorrowAdded = (newBorrow) => {
    setBorrows((currentBorrows) => [...currentBorrows, newBorrow]);
  };
  const getBookTitle = (bookId) => {
    const book = books.find((book) => book.id === bookId);
    return book ? book.title : "Unknow Book";
  };
  //button return
  const handleReturn = async (borrow) => {
    try {
      const book = books.find((book) => book.id === borrow.bookId);

      await updateBook(book.id, {
        ...book,
        available: true,
      });

      const updatedBorrow = await updateBorrow(borrow.id, {
        ...borrow,
        returnDate: new Date().toISOString().split("T")[0],
      });

      setBorrows((currentBorrows) =>
        currentBorrows.map((item) =>
          item.id === updatedBorrow.id ? updatedBorrow : item,
        ),
      );

      setBooks((currentBooks) =>
        currentBooks.map((item) =>
          item.id === book.id ? { ...item, available: true } : item,
        ),
      );
    } catch (error) {
      setError("Failed to return book");
    }
  };
  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900">Borrows</h1>

        <p className="mt-2 text-slate-500">
          Manage borrowed books and returns.
        </p>
      </div>

      <BorrowForm books={books} onBorrowAdded={handleBorrowAdded} />

      <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-4">Book</th>
              <th className="px-6 py-4">Borrower</th>
              <th className="px-6 py-4">Borrow Date</th>
              <th className="px-6 py-4">Return Date</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {borrows.map((borrow) => (
              <tr key={borrow.id} className="border-t border-slate-200">
                <td className="px-6 py-4 font-medium">
                  {getBookTitle(borrow.bookId)}
                </td>

                <td className="px-6 py-4">{borrow.borrowerName}</td>

                <td className="px-6 py-4">{borrow.borrowDate}</td>

                <td className="px-6 py-4">
                  {borrow.returnDate || "Not returned"}
                </td>
                <td className="px-6 py-4">
                  {borrow.returnDate ? (
                    <span className="text-green-600 font-medium">Returned</span>
                  ) : (
                    <button
                      onClick={() => handleReturn(borrow)}
                      className="rounded-lg bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700"
                    >
                      Return
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Borrow;

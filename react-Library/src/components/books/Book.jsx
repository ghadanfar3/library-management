import { useEffect, useState } from "react";
import { deleteBook, getBooks, getAuthors } from "../../services/api";
import Loading from "../common/Loading";
import ErrorMessage from "../common/ErrorMessage";
import BookFilters from "./BookFilters";
import BookForm from "./BookForm";
import BookItem from "./BookItem";

const Book = () => {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    authorId: "",
    category: "",
  });
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const bookData = await getBooks();
        const authorsData = await getAuthors();
        setBooks(bookData);
        setAuthors(authorsData);
      } catch (error) {
        setError("Failed to load books");
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);
  const handleBookAdded = (newBook) => {
    setBooks((currentBook) => [...currentBook, newBook]);
  };
  const handleBookUpdate = (updatedBook) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === updatedBook.id ? updatedBook : book,
      ),
    );
  };
  const handleBookDeleted = async (id) => {
    await deleteBook(id);
    setBooks((currentBooks) => currentBooks.filter((book) => book.id !== id));
  };
  const getAuthorName = (authorId) => {
    const author = authors.find((author) => author.id === authorId);
    return author ? author.name : "Unknown Author";
  };

  const categories = [...new Set(books.map((book) => book.category))];
  const filteredBooks = books.filter((book) => {
    const matchesAuthor =
      !filters.authorId || book.authorId === filters.authorId;
    const matchesCategory =
      !filters.category || book.category === filters.category;
    return matchesAuthor && matchesCategory;
  });
  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900">Books</h1>

        <p className="mt-2 text-slate-500">
          Manage your library books, authors, categories and availability.
        </p>
      </div>

      <BookForm authors={authors} onBookAdded={handleBookAdded} />
      <BookFilters
        authors={authors}
        categories={categories}
        onFilter={setFilters}
      />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookItem
              key={book.id}
              book={book}
              authorName={getAuthorName(book.authorId)}
              authors={authors}
              onUpdate={handleBookUpdate}
              onDelete={handleBookDeleted}
            />
          ))
        ) : (
          <div className="col-span-full rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-medium text-slate-500">No books found</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Book;

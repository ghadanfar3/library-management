import { useEffect, useState } from "react";
import { getAuthors, deleteAuthor } from "../../services/api";
import AuthorForm from "./AuthorForm";
import ErrorMessage from "../common/ErrorMessage";
import Loading from "../common/Loading";
import AuthorItem from "./AuthorItem";
const Author = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingAuthor, setEditingAuthor] = useState(null);
  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const data = await getAuthors();
        setAuthors(data);
      } catch (error) {
        setError("Failed to load authors");
      } finally {
        setLoading(false);
      }
    };
    fetchAuthors();
  }, []);

  const handleAuthorAdded = (newAuthor) => {
    console.log("New author:", newAuthor);
    setAuthors((currentAuthors) => [...currentAuthors, newAuthor]);
  };
  const handleAuthorUpdate = (updatedAuthor) => {
    setAuthors((currentAuthors) =>
      currentAuthors.map((author) =>
        author.id === updatedAuthor.id ? updatedAuthor : author,
      ),
    );
    setEditingAuthor(null);
  };
  const handleAuthorDeleted = async (id) => {
    await deleteAuthor(id);
    setAuthors((currentAuthors) =>
      currentAuthors.filter((author) => author.id !== id),
    );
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
        <h1 className="text-4xl font-bold text-slate-900">Authors</h1>

        <p className="mt-2 text-slate-500">
          Manage the authors in your library.
        </p>
      </div>

      <AuthorForm
        onAuthorAdded={handleAuthorAdded}
        editingAuthor={editingAuthor}
        onAuthorUpdated={handleAuthorUpdate}
      />

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {authors.map((author) => (
          <AuthorItem
            key={author.id}
            author={author}
            onEdit={setEditingAuthor}
            onDelete={handleAuthorDeleted}
          />
        ))}
      </div>
    </main>
  );
};

export default Author;

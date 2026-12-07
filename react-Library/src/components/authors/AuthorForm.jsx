import { useEffect, useState } from "react";
import { addAuthor, updateAuthor } from "../../services/api";
const AuthorForm = ({ onAuthorAdded, editingAuthor, onAuthorUpdated }) => {
  const [name, setName] = useState("");
  const [nationality, setNationality] = useState("");
  useEffect(() => {
    if (editingAuthor) {
      setName(editingAuthor.name);
      setNationality(editingAuthor.nationality);
    }
  }, [editingAuthor]);
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim() || !nationality.trim()) {
      return;
    }
    const authorData = {
      name,
      nationality,
    };
    if (editingAuthor) {
      const updatedAuthor = await updateAuthor(editingAuthor.id, authorData);
      onAuthorUpdated(updatedAuthor);
    } else {
      const addedAuthor = await addAuthor(authorData);
      onAuthorAdded(addedAuthor);
    }

    setName("");
    setNationality("");
  };
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-slate-900">
        Add New Author
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:flex-row">
        <input
          type="text"
          placeholder="Author name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        <input
          type="text"
          placeholder="Nationality"
          value={nationality}
          onChange={(event) => setNationality(event.target.value)}
          required
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition hover:bg-blue-700"
        >
          {editingAuthor ? "Update Author" : "Add Author"}
        </button>
      </form>
    </div>
  );
};

export default AuthorForm;

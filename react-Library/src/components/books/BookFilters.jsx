import { useState } from "react";

const BookFilters = ({ authors, categories, onFilter }) => {
  const [authorId, setAuthorId] = useState("");
  const [category, setCategory] = useState("");

  const handleAuthorChange = (event) => {
    const value = event.target.value;

    setAuthorId(value);

    onFilter({
      authorId: value,
      category,
    });
  };

  const handleCategoryChange = (event) => {
    const value = event.target.value;

    setCategory(value);

    onFilter({
      authorId,
      category: value,
    });
  };

  return (
    <div className="mx-auto mt-6 max-w-4xl rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Filter Books</h2>

        <p className="text-sm text-slate-500">
          Filter books by author or category.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <select
          value={authorId}
          onChange={handleAuthorChange}
          className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value="">All Authors</option>

          {authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>

        <select
          value={category}
          onChange={handleCategoryChange}
          className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value="">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default BookFilters;

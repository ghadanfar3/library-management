const apiUrl = "http://localhost:3000";

// Author
//GetAuthors
export const getAuthors = async () => {
  const response = await fetch(`${apiUrl}/authors`);
  return response.json();
};
//AddAuthor
export const addAuthor = async (author) => {
  const response = await fetch(`${apiUrl}/authors`, {
    method: "POST",
    Headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(author),
  });
  return response.json();
};
//updateAuthor
export const updateAuthor = async (id, author) => {
  const response = await fetch(`${apiUrl}/authors/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(author),
  });
  return response.json();
};
//DeleteAuthor
export const deleteAuthor = async (id) => {
  await fetch(`${apiUrl}/authors/${id}`, {
    method: "DELETE",
  });
};
//BOOk
//getBook
export const getBooks = async () => {
  const response = await fetch(`${apiUrl}/books`);
  return response.json();
};
//AddBook
export const addBook = async (book) => {
  const response = await fetch(`${apiUrl}/books`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });
  return response.json();
};

//updateBook
export const updateBook = async (id, book) => {
  const response = await fetch(`${apiUrl}/books/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });
  return response.json();
};
//DeleteBook
export const deleteBook = async (id) => {
  await fetch(`${apiUrl}/books/${id}`, {
    method: "DELETE",
  });
};

//Borrows
//getBorrows
export const getBorrows = async () => {
  const response = await fetch(`${apiUrl}/borrows`);
  return response.json();
};
//AddBorrows
export const addBorrow = async (borrow) => {
  const response = await fetch(`${apiUrl}/borrows`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(borrow),
  });
  return response.json();
};

//updateBorrows
export const updateBorrow = async (id, borrow) => {
  const response = await fetch(`${apiUrl}/borrows/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(borrow),
  });
  return response.json();
};

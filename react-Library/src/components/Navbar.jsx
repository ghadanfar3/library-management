import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="text-2xl font-bold">
          <NavLink
            to="/authors"
            className="rounded-lg px-4 py-2 transition hover:bg-slate-700"
          >
            📚 Library Manager
          </NavLink>
        </div>

        <div className="flex gap-2">
          <NavLink
            to="/authors"
            className="rounded-lg px-4 py-2 transition hover:bg-slate-700"
          >
            Authors
          </NavLink>

          <NavLink
            to="/books"
            className="rounded-lg px-4 py-2 transition hover:bg-slate-700"
          >
            Books
          </NavLink>

          <NavLink
            to="/borrows"
            className="rounded-lg px-4 py-2 transition hover:bg-slate-700"
          >
            Borrows
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

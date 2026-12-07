import { useState } from "react";
import ConfirmModal from "../common/ConfirmModal";

const AuthorItem = ({ author, onEdit, onDelete }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setDeleteError("");

      await onDelete(author.id);
      setShowDeleteModal(false);
    } catch (error) {
      setDeleteError("Failed to delete author");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">{author.name}</h2>

          <p className="mt-2 text-slate-500">{author.nationality}</p>
        </div>

        {deleteError && (
          <p className="mb-4 rounded-lg bg-red-50 p-2 text-sm text-red-600">
            {deleteError}
          </p>
        )}

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(author)}
            className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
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
      </div>

      {showDeleteModal && (
        <ConfirmModal
          title="Delete Author"
          message={`Are you sure you want to delete "${author.name}"?`}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(false)}
          loading={deleting}
        />
      )}
    </>
  );
};

export default AuthorItem;

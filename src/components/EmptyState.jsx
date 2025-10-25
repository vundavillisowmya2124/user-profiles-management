export default function EmptyState({ onAdd }) {
  return (
    <div className="text-center mt-20">
      <p className="text-gray-500 mb-4">No users yet. Add your first user!</p>
      <button
        onClick={onAdd}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        + Add User
      </button>
    </div>
  );
}

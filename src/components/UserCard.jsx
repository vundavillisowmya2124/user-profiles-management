export default function UserCard({ user, onEdit, onDelete }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
      <div className="flex flex-col items-center">
        <img
          src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${user.name}`}
          alt={user.name}
          className="w-20 h-20 rounded-full mb-3"
        />
        <h2 className="text-lg font-semibold">{user.name}</h2>
        <p className="text-gray-500 text-sm">{user.email}</p>
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onEdit(user)}
            className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(user.id)}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

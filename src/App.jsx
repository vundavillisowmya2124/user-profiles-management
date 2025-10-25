import { useEffect, useState } from "react";
import Header from "./components/Header";
import UserGrid from "./components/UserGrid";
import UserModal from "./components/UserModal";
import EmptyState from "./components/EmptyState";
import Toast from "./components/Toast";

export default function App() {
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem("users");
    return stored ? JSON.parse(stored) : [];
  });

  const [selectedUser, setSelectedUser] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleAddUser = (user) => {
    setUsers([...users, { id: Date.now(), ...user }]);
    setToast("User added successfully!");
  };

  const handleEditUser = (user) => {
    setUsers(users.map((u) => (u.id === user.id ? user : u)));
    setToast("User updated successfully!");
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
    setToast("User deleted successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAdd={() => setSelectedUser({})} />
      <main className="p-6">
        {users.length > 0 ? (
          <UserGrid
            users={users}
            onEdit={setSelectedUser}
            onDelete={handleDeleteUser}
          />
        ) : (
          <EmptyState onAdd={() => setSelectedUser({})} />
        )}
      </main>

      {selectedUser && (
        <UserModal
          user={selectedUser}
          onSave={(u) => {
            selectedUser.id ? handleEditUser(u) : handleAddUser(u);
            setSelectedUser(null);
          }}
          onClose={() => setSelectedUser(null)}
        />
      )}

      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}

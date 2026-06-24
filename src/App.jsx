import { useState } from "react";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Akshit", email: "Akshit@gmail.com", active: true },
    { id: 2, name: "Mayank", email: "Mayank@gmail.com", active: true},
    { id: 3, name: "Vignesh", email: "Vignesh@gmail.com", active: true },
    { id: 4, name: "Het", email: "Het@gmail.com", active: true },
    { id: 5, name: "Meet", email: "Meet@gmail.com", active: false },
    { id: 6, name: "Harsh", email: "Harsh@gmail.com", active: false },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
  });

  // Toggle active/inactive
  const toggleStatus = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, active: !user.active } : user
      )
    );
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  // Add user
  const addUser = () => {
    if (!newUser.name || !newUser.email) return;

    const newEntry = {
      id: Date.now(),
      name: newUser.name,
      email: newUser.email,
      active: true,
    };

    setUsers([...users, newEntry]);
    setNewUser({ name: "", email: "" });
  };

  // Search + Filter logic
  const filteredUsers = users.filter((user) => {
    const matchSearch = user.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all"
        ? true
        : filter === "active"
        ? user.active
        : !user.active;

    return matchSearch && matchFilter;
  });

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>User List App 🪪</h1>

      {/* Add User */}
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) =>
            setNewUser({ ...newUser, name: e.target.value })
          }
        />

        <br />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) =>
            setNewUser({ ...newUser, email: e.target.value })
          }
        />

        <br />
        <br />

        <button onClick={addUser}>Add User</button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "30%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      {/* Filter */}
      <div
        style={{
          margin: "10px",
          display: "flex",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("inactive")}>
          Inactive
        </button>
      </div>

      {/* Users List */}
      {filteredUsers.length === 0 ? (
        <h2>No users found</h2>
      ) : (
        filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            toggleStatus={toggleStatus}
            deleteUser={deleteUser}
          />
        ))
      )}
    </div>
  );
}

export default App;
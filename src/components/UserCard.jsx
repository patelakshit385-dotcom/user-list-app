function UserCard({ user, toggleStatus, deleteUser }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        margin: "10px",
        borderRadius: "8px",
        backgroundColor: user.active ? "#e6ffe6" : "#ffe6e6",
      }}
    >
      <h3>{user.name}</h3>
      <p>{user.email}</p>

      <p>
        Status:{" "}
        <strong style={{ color: user.active ? "Blue" : "red" }}>
          {user.active ? "Active" : "Inactive"}
        </strong>
      </p>

      <button onClick={() => toggleStatus(user.id)}>
        Toggle
      </button>

      <button
        onClick={() => deleteUser(user.id)}
        style={{ marginLeft: "10px", backgroundColor: "red" }}
      >
        Delete
      </button>
    </div>
  );
}

export default UserCard;
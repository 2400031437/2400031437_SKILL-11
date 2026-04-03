import React, { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";
import "../App.css";

function Dashboard() {
  const [page, setPage] = useState("");

  return (
    <div>
      <div className="navbar">React API Dashboard</div>

      <div className="nav-buttons">
        <button onClick={() => setPage("local")}>Local Users</button>
        <button onClick={() => setPage("api")}>Users API</button>
        <button onClick={() => setPage("fake")}>Fake Posts</button>
      </div>

      {page === "local" && <LocalUserList />}
      {page === "api" && <UserList />}
      {page === "fake" && <FakePostList />}
    </div>
  );
}

export default Dashboard;
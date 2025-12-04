
import React, { useState } from "react";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("basic"); // "basic" | "about" | "edit"

  const [profile, setProfile] = useState({
    fullName: "Pavithra K",
    title: "Student / Developer",
    email: "2315052@nec.edu.in",
    city: "Kovilpatti, Tamilnadu",
    about:
      "I am a motivated learner who enjoys coding, solving problems, and exploring new technologies.",
    profilePic: "https://via.placeholder.com/160"
  });

  const handleChange = (field, value) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="app">
      <header className="navbar">
        <h1 className="logo">My Simple Profile</h1>
        <nav className="nav-links">
          <button
            className={currentPage === "basic" ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage("basic")}
          >
            Basic Info
          </button>
          <button
            className={currentPage === "about" ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage("about")}
          >
            About Me
          </button>
          <button
            className={currentPage === "edit" ? "nav-btn active" : "nav-btn"}
            onClick={() => setCurrentPage("edit")}
          >
            Edit Details
          </button>
        </nav>
      </header>

      <main className="page-container">
        {currentPage === "basic" && <BasicInfoPage profile={profile} />}
        {currentPage === "about" && <AboutPage profile={profile} />}
        {currentPage === "edit" && (
          <EditPage profile={profile} onChange={handleChange} />
        )}
      </main>
    </div>
  );
}

function BasicInfoPage({ profile }) {
  return (
    <section className="card">
      <h2>Basic Information</h2>
      <p>
        <span className="label">Name:</span> {profile.fullName}
      </p>
      <p>
        <span className="label">Title:</span> {profile.title}
      </p>
      <p>
        <span className="label">Email:</span> {profile.email}
      </p>
      <p>
        <span className="label">City:</span> {profile.city}
      </p>
      <p className="note">
        {}
      </p>
    </section>
  );
}

function AboutPage({ profile }) {
  return (
    <section className="card about-card">
      <div className="profile-pic-wrapper">
        <img
          src={profile.profilePic}
          alt="Profile"
          className="profile-pic"
        />
      </div>
      <div className="about-text">
        <h2>About Me</h2>
        <p>{profile.about}</p>
      </div>
    </section>
  );
}

function EditPage({ profile, onChange }) {
  return (
    <section className="card">
      <h2>Edit My Details</h2>

      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          value={profile.fullName}
          onChange={(e) => onChange("fullName", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={profile.title}
          onChange={(e) => onChange("title", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Email (non-personal / demo)</label>
        <input
          type="email"
          value={profile.email}
          onChange={(e) => onChange("email", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>City</label>
        <input
          type="text"
          value={profile.city}
          onChange={(e) => onChange("city", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Profile Picture URL</label>
        <input
          type="text"
          value={profile.profilePic}
          onChange={(e) => onChange("profilePic", e.target.value)}
        />
        <small>
          You can paste any image URL here. The About page will update.
        </small>
      </div>

      <div className="form-group">
        <label>About Me</label>
        <textarea
          rows="4"
          value={profile.about}
          onChange={(e) => onChange("about", e.target.value)}
        />
      </div>

      <p className="note">
        All changes here are saved in memory and will show on the other pages.
      </p>
    </section>
  );
}

export default App;

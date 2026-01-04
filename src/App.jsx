// src/App.jsx
import React from 'react'
import './App.css'
 
function App() {
  return (
    <div className="container">
      {/* Header Section */}
      <header>
        <h1>Your Name</h1>
        <p>Frontend Developer | Tech Enthusiast</p>
      </header>
 
      {/* About Section */}
      <section>
        <h2>About Me</h2>
        <p>
          Hello! I am a developer passionate about building clean web applications.
          Currently working with React and JavaScript to solve real-world problems.
        </p>
      </section>
 
      {/* Projects Section */}
      <section>
        <h2>Projects</h2>
        
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>A personal portfolio built entirely in GitHub Codespaces using React.</p>
        </div>
 
        <div className="project-card">
          <h3>Task Manager</h3>
          <p>A simple To-Do list app using LocalStorage and React State.</p>
        </div>
      </section>
 
      {/* Contact Section */}
      <section>
        <h2>Contact</h2>
        <p>Email: email@example.com</p>
        <p>GitHub: <a href="https://github.com/yourusername">github.com/yourusername</a></p>
      </section>
 
      <footer>
        <p>© 2024 Your Name. Built in GitHub Codespaces.</p>
      </footer>
    </div>
  )
}
 
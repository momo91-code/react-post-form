import { useState } from 'react'

import './App.css'

function App() {
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pubblic, setPubblic] = useState(false);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <a className="navbar-brand" href="#">|   React Post Form   |</a>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item active">
              <a className="nav-link" href="#">Blog</a>
            </li>
          </ul>
        </div>
      </nav>
      <div className="container mt-3">
        <div className="row">
          <div className="col-md-8">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="row g-3 row-cols-2">
                <div className="col">
                  <input
                    className="form-control"
                    placeholder="Title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="col">
                  <input
                    className="form-control"
                    placeholder="Author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                </div>
                <div className="col">
                  <input
                    className="form-control"
                    placeholder="Body"
                    type="text"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                  />
                </div>
                <div className="col form-check">
                  <label className="form-check-label" htmlFor="inlineCheckbox1">Public</label>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={pubblic}
                    onChange={(e) => setPubblic(e.target.checked)}
                  />
                </div>
              </div>
            </form>
          </div>
          <div className="card" style={{ width: '18rem' }}>
            <div className="card-body">
              <h5 className="card-title">Title: {title}</h5>
              <h6 className="card-subtitle mb-2 text-muted">Author: {author}</h6>
              <p className="card-text">Description: {body}</p>
              <p>Public: {pubblic ? "YES" : "NO"}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )

};


export default App;

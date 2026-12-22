
import './App.css';

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskNest</h2>

        <nav>
          <p className="active">Dashboard</p>
          <p>My Tasks</p>
          <p>Completed</p>
        </nav>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>Welcome to TaskNest!</h1>
            <p>Organize your tasks and achieve your goals.</p>
          </div>
          <button>+ Add Task</button>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Total Tasks</h3>
            <h1>12</h1>
          </div>

          <div className="card">
            <h3>Pending Tasks</h3>
            <h1>5</h1>
          </div>

          <div className="card">
            <h3>Completed Tasks</h3>
            <h1>7</h1>
          </div>
        </section>

        <section className="tasks">
          <h2>Recent Tasks</h2>

          <div className="task">
            <span>Complete MongoDB Project</span>
            <span className="pending">Pending</span>
          </div>

          <div className="task">
            <span>Prepare Assignment</span>
            <span className="completed">Completed</span>
          </div>

          <div className="task">
            <span>Study JavaScript</span>
            <span className="pending">Pending</span>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;


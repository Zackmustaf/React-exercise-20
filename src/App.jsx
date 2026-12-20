import { useEffect, useState } from 'react';
import "tailwindcss";
// @import tail from './tailwindcss';

function App() {
  const [activeTab, setActiveTab] = useState('todo');

  // Todo state
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Study Timer state (seconds)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue.trim(), completed: false },
    ]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100">
      {/* Top Tabs */}
      <nav className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('todo')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'todo'
                ? 'bg-purple-100 text-purple-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Todo App
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('timer')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'timer'
                ? 'bg-purple-100 text-purple-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Study Timer
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="py-8 px-4">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-8">
            {activeTab === 'todo' ? (
              <>
                <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
                  My Todo List
                </h1>

                <form onSubmit={handleSubmit} className="mb-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Add a new todo..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </form>

                <div className="space-y-3">
                  {todos.map((todo) => (
                    <div
                      key={todo.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                    >
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="h-5 w-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span
                        className={`flex-1 ${
                          todo.completed
                            ? 'text-gray-400 line-through'
                            : 'text-gray-700'
                        }`}
                      >
                        {todo.text}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteTodo(todo.id)}
                        className="px-2 py-1 text-sm font-medium text-red-600 hover:text-red-700 focus:outline-none"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>

                {todos.length === 0 && (
                  <p className="text-center text-gray-500 mt-6">
                    No todos yet. Add some tasks above!
                  </p>
                )}
              </>
            ) : (
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">
                  Study Timer
                </h1>
                <div className="text-5xl font-mono font-bold text-purple-600 mb-8">
                  {minutes}:{seconds}
                </div>
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsRunning((prev) => !prev)}
                    className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    {isRunning ? 'Pause' : 'Start'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsRunning(false);
                      setSecondsLeft(25 * 60);
                    }}
                    className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
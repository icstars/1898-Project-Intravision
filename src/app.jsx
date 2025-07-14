function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="bg-blue-600 text-white p-4 rounded">
        <h1 className="text-3xl font-bold">Tailwind + React</h1>
      </header>
      <main className="mt-6">
        <div className="bg-white shadow p-6 rounded max-w-lg mx-auto">
          <p className="text-lg">Welcome to your Tailwind-powered site!</p>
          <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            Get Started
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
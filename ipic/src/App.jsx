import Home from './components/Home'
function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 pt-4 ">
      <div className="text-center text-3xl font-bold mb-4">
        <h1 className="text-5xl font-bold text-gray-800">AI Image Enhancer</h1>
        <p className="text-lg text-gray-500 pt-4">Upload your Image and let ai enhance it!</p>
        
      </div>
      <Home />

      <div className="text-center text-lg text-gray-500 mt-4">
        <p>Upload your Image and let ai enhance it!</p>
      </div>
    </div>
  )
}

export default App
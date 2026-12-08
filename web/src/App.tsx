import { useEffect, useState } from 'react'

function App() {
  const [result, setResult] = useState<string>('loading...')

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setResult(JSON.stringify(data)))
      .catch((err) => setResult(`error: ${err}`))
  }, [])

  return (
    <main>
      <h1>human-eval-chess</h1>
      <p>/api/health: {result}</p>
    </main>
  )
}

export default App

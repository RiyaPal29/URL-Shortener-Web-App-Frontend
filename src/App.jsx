import { useState } from 'react'
import ShortenForm from './components/ShortenForm'
import UrlList from './components/UrlList'
import './App.css'

function App() {
  const [urls, setUrls] = useState([])

  // Simple shortener: generates a random 6-char string
  const shortenUrl = (originalUrl) => {
    const shortUrl = `${window.location.origin}/${Math.random().toString(36).substr(2, 6)}`
    setUrls([{ originalUrl, shortUrl }, ...urls])
  }

  return (
    <div className="container">
      <h1>URL Shortener</h1>
      <ShortenForm onShorten={shortenUrl} />
      <UrlList urls={urls} />
    </div>
  )
}

export default App
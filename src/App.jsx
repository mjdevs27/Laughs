import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // Collection of jokes
  const jokes = [
    "Why don't scientists trust atoms? Because they make up everything!",
    "Why did the scarecrow win an award? Because he was outstanding in his field!",
    "Why don't eggs tell jokes? They'd crack each other up!",
    "What do you call a fake noodle? An impasta!",
    "Why did the math book look so sad? Because it had too many problems!",
    "What do you call a bear with no teeth? A gummy bear!",
    "Why don't skeletons fight each other? They don't have the guts!",
    "What do you call a fish wearing a bowtie? So-fish-ticated!",
    "Why did the bicycle fall over? Because it was two-tired!",
    "What do you call a can opener that doesn't work? A can't opener!",
    "Why did the cookie go to the doctor? Because it was feeling crumbly!",
    "What do you call a dinosaur that crashes his car? Tyrannosaurus wrecks!",
    "Why don't oysters donate to charity? Because they're shellfish!",
    "What do you call a sleeping bull? A bulldozer!",
    "Why did the golfer bring two pairs of pants? In case he got a hole in one!"
  ]

  const generateRandomJoke = () => {
    const randomIndex = Math.floor(Math.random() * jokes.length)
    return jokes[randomIndex]
  }

  const generateQRCode = async () => {
    setIsLoading(true)
    setError('')
    
    try {
      // Dynamically import QRCode to handle potential import issues
      const QRCode = await import('qrcode')
      
      const joke = generateRandomJoke()
      
      // Create a simple text-based QR code with just the joke
      // This is much smaller and will fit in a QR code
      const jokeText = `JOKE: ${joke}\n\nScan this QR code to see your joke! 😄`
      
      // Generate QR code with just the text
      const qrCodeDataUrl = await QRCode.default.toDataURL(jokeText, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        errorCorrectionLevel: 'M' // Medium error correction for better reliability
      })
      
      setQrCodeUrl(qrCodeDataUrl)
    } catch (err) {
      console.error('Error generating QR code:', err)
      setError(`Failed to generate QR code: ${err.message}. Please try again.`)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    // Generate initial QR code on component mount
    generateQRCode()
  }, [])

  const downloadQRCode = () => {
    if (qrCodeUrl) {
      const link = document.createElement('a')
      link.download = 'joke-qr-code.png'
      link.href = qrCodeUrl
      link.click()
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🎭 QR Joke Generator</h1>
        <p>Generate QR codes with surprise jokes!</p>
      </header>

      <main className="main">
        <div className="controls">
          <button 
            onClick={generateQRCode} 
            disabled={isLoading}
            className="generate-btn"
          >
            {isLoading ? 'Generating...' : '🎲 Generate Surprise Joke QR'}
          </button>
        </div>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <div className="content">
          {qrCodeUrl && (
            <div className="qr-section">
              <div className="qr-container">
                <img src={qrCodeUrl} alt="QR Code" className="qr-code" />
              </div>
              <div className="qr-actions">
                <button onClick={downloadQRCode} className="download-btn">
                  📥 Download QR Code
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="instructions">
          <h3>How it works:</h3>
          <ol>
            <li>Click "Generate Surprise Joke QR" to create a new QR code</li>
            <li>Scan the QR code with your phone's camera or QR scanner app</li>
            <li>Discover the surprise joke that appears!</li>
            <li>Download the QR code to share with friends</li>
          </ol>
          <p className="surprise-note">🤫 The joke is a surprise - you won't know what it is until you scan!</p>
        </div>
      </main>
    </div>
  )
}

export default App

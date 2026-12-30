import { useState } from 'react'

const API_URL = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data='

export default function QrGenerator() {
  const [input, setInput] = useState('')
  const [src, setSrc] = useState('')
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // Handles both the button click and the Enter key
  function handleSubmit(event) {
    event.preventDefault()
    const nextSrc = API_URL + encodeURIComponent(input)

    // The same URL won't fire onLoad again, so don't start the spinner
    if (nextSrc === src) return

    setLoading(true)
    setLoaded(false) // hide the old code so the new one animates in
    setSrc(nextSrc)
  }

  function handleLoad() {
    setLoading(false)
    setLoaded(true)
  }

  function handleError() {
    setLoading(false)
    setLoaded(false)
    setSrc('') // allows retrying the same text
  }

  // The image is on another domain, where <a download> is ignored, so fetch it first
  async function handleDownload() {
    // Larger than the preview, with a white margin so it scans well
    const url = src.replace('size=150x150', 'size=600x600&qzone=2')

    try {
      const response = await fetch(url)
      if (!response.ok) throw new Error(response.statusText)

      const link = document.createElement('a')
      link.href = URL.createObjectURL(await response.blob())
      link.download = 'qr-code.png'
      link.click()
      URL.revokeObjectURL(link.href)
    } catch {
      alert('Could not download the QR code. Please try again.')
    }
  }

  return (
    <div className="container">
      <main className="card">
        <h1>QR Code Generator</h1>
        <p className="subtitle">Turn any link into a scannable code</p>

        <form className="box" onSubmit={handleSubmit}>
          <input
            type="text"
            id="input"
            placeholder="Enter URL Here"
            aria-label="URL"
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          <button type="submit" id="qr-code">
            {loading && <span id="loading" />}
            {loading ? 'Creating...' : 'Create QR'}
          </button>
        </form>

        {src && (
          <img
            id="codeImg"
            src={src}
            alt="Generated QR code"
            style={{ display: loaded ? 'block' : 'none' }}
            onLoad={handleLoad}
            onError={handleError}
          />
        )}

        {src && loaded && (
          <button type="button" className="download" onClick={handleDownload}>
            Download QR
          </button>
        )}
      </main>
    </div>
  )
}

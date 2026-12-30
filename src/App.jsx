import { useEffect, useState } from 'react'
import QrGenerator from './components/QrGenerator.jsx'
import Footer from './components/Footer.jsx'
import Loader from './components/Loader.jsx'
import background from './assets/background.jpeg'

const MIN_LOADER_MS = 900 // avoids a flash when the photo is already cached
const MAX_LOADER_MS = 10000 // never trap the user on a very slow connection

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const startedAt = Date.now()
    let timer
    const finish = () => {
      clearTimeout(timer)
      timer = setTimeout(() => setReady(true), MIN_LOADER_MS - (Date.now() - startedAt))
    }

    const image = new Image()
    image.onload = image.onerror = finish
    image.src = background
    const fallback = setTimeout(() => setReady(true), MAX_LOADER_MS)

    return () => {
      image.onload = image.onerror = null
      clearTimeout(timer)
      clearTimeout(fallback)
    }
  }, [])

  return (
    <>
      <Loader done={ready} />

      {/* Mounted only when ready, so the entrance animations are seen */}
      {ready && (
        <>
          <QrGenerator />
          <Footer />
        </>
      )}
    </>
  )
}

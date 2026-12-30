// Full-screen cover shown until the background photo is ready
export default function Loader({ done }) {
  return (
    <div className={done ? 'loader done' : 'loader'} role="status" aria-label="Loading">
      <div className="loader-ring">
        {Array.from({ length: 9 }, (_, i) => (
          // Delay grows along the diagonals, so a wave runs across the tiles
          <i key={i} style={{ animationDelay: `${((i % 3) + Math.floor(i / 3)) * 0.12}s` }} />
        ))}
      </div>
      <p>Loading</p>
    </div>
  )
}

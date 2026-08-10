export const FloatingHearts = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
    {Array.from({ length: 16 }, (_, index) => (
      <span
        key={index}
        className="floating-heart"
        style={{
          left: `${6 + ((index * 13) % 88)}%`,
          animationDelay: `${index * 0.65}s`,
          animationDuration: `${9 + (index % 5)}s`,
        }}
      >
        ♥
      </span>
    ))}
  </div>
)

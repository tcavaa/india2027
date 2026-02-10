function ProgressIndicator({ current, total }) {
  const progress = Math.round((current / total) * 100)

  return (
    <section className="progress-indicator" aria-label="ტურის პროგრესი">
      <p>
        ინდური სიგიჟის დღე <strong>{current}</strong> / <strong>{total}</strong>
      </p>
      <div className="progress-bar">
        <span style={{ width: `${progress}%` }} />
      </div>
    </section>
  )
}

export default ProgressIndicator

import ImagePlaceholder from './ImagePlaceholder'

function DayCard({ cityId, day, isSelected, onSelect, onHover }) {
  const onKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect()
    }
  }

  return (
    <article className={`day-card ${isSelected ? 'selected' : ''}`} onMouseEnter={onHover}>
      <div
        className="day-card-hitbox"
        role="button"
        tabIndex={0}
        onClick={onSelect}
        onKeyDown={onKeyDown}
        aria-label={`გახსენი დღე ${day.number}`}
      >
        <div className="day-title-line">
          <h5>დღე {day.number}</h5>
          <span className="day-tag">{day.name}</span>
        </div>

        <p className="day-place">{day.place}</p>
        <p className="day-activity">
          <span role="img" aria-hidden="true">
            🎯
          </span>{' '}
          {day.activity}
        </p>

        <div className="image-row">
          {day.images.map((imagePath) => (
            <ImagePlaceholder key={imagePath} cityId={cityId} src={imagePath} />
          ))}
        </div>
      </div>
    </article>
  )
}

export default DayCard

import DayCard from './DayCard'

function CitySection({ city, isActive, selectedDayIndex, onSelectDay, onHover }) {
  return (
    <section className={`city-section ${city.themeClass} ${isActive ? 'active' : ''}`} aria-hidden={!isActive}>
      <div className="city-header">
        <h3>
          {city.title} <span>({city.stay})</span>
        </h3>
        <p>{city.vibe}</p>
      </div>

      <p className="city-intro">{city.intro}</p>

      <div className="city-highlights">
        <div className="highlight-box">
          <h4>აუცილებელი ადგილები</h4>
          <ul>
            {city.mustSee.map((place) => (
              <li key={place}>{place}</li>
            ))}
          </ul>
        </div>
        <div className="highlight-box">
          <h4>ლოკალური გამოცდილება</h4>
          <ul>
            {city.localExperiences.map((experience) => (
              <li key={experience}>{experience}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rangoli-divider" aria-hidden="true" />

      <div className="day-grid">
        {city.days.map((day, index) => (
          <DayCard
            key={`${city.id}-${day.number}`}
            cityId={city.id}
            day={day}
            isSelected={selectedDayIndex === index}
            onSelect={() => onSelectDay(index)}
            onHover={onHover}
          />
        ))}
      </div>
    </section>
  )
}

export default CitySection

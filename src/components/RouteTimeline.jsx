function RouteTimeline({ cities, activeCityId, onChangeCity, onHover }) {
  return (
    <section className="route-timeline">
      <h2>დიადი თავდაჯერებულობის მარშრუტი</h2>
      <div className="route-track" role="tablist" aria-label="ტურის მარშრუტი">
        {cities.map((city, index) => {
          const active = city.id === activeCityId
          return (
            <div key={city.id} className="route-stop-wrap">
              <button
                type="button"
                role="tab"
                aria-selected={active}
                className={`route-stop ${active ? 'active' : ''}`}
                onClick={() => onChangeCity(city.id)}
                onMouseEnter={onHover}
              >
                <span className="route-city">{city.title}</span>
                <span className="route-stay">{city.stay}</span>
              </button>
              {index !== cities.length - 1 && <span className="route-divider" aria-hidden="true" />}
            </div>
          )
        })}
      </div>

      <div className="route-covers" aria-label="ქალაქების ქავერები">
        {cities.map((city) => {
          const active = city.id === activeCityId
          return (
            <button
              key={`${city.id}-cover`}
              type="button"
              className={`route-cover-card ${active ? 'active' : ''} ${city.coverImage ? '' : 'no-image'}`}
              onClick={() => onChangeCity(city.id)}
              onMouseEnter={onHover}
              aria-label={`${city.title} ქავერის გახსნა`}
            >
              {city.coverImage ? (
                <img src={city.coverImage} alt={`${city.title} ქავერი`} loading="lazy" />
              ) : (
                <div className="route-cover-fallback" aria-hidden="true">
                  🏔️
                </div>
              )}
              <span className="route-cover-overlay" />
              <span className="route-cover-title">{city.title}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default RouteTimeline

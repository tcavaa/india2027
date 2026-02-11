import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { tourCities } from './data/tourData'
import LandingScreen from './components/LandingScreen'
import RouteTimeline from './components/RouteTimeline'
import CitySection from './components/CitySection'
import SoundToggle from './components/SoundToggle'
import ProgressIndicator from './components/ProgressIndicator'

const SOUND_PATHS = {
  background: '/assets/sounds/sitar-loop.mp3',
  hover: '/assets/sounds/hover-tabla.mp3',
  transition: '/assets/sounds/page-transition-flute.mp3',
  click: '/assets/sounds/temple-bell.mp3',
  ambient: null,
}

function App() {
  const [started, setStarted] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [activeCityId, setActiveCityId] = useState(tourCities[0].id)
  const [cityPetals, setCityPetals] = useState([])
  const [selectedDayByCity, setSelectedDayByCity] = useState(
    () =>
      Object.fromEntries(
        tourCities.map((city) => [
          city.id,
          city.days.find((day) => day.highlight) ? city.days.findIndex((day) => day.highlight) : 0,
        ]),
      ),
  )
  const [easterEggState, setEasterEggState] = useState({
    cowSpin: false,
    rickshawBounce: false,
  })
  const bgAudioRef = useRef(null)
  const ambientAudioRef = useRef(null)

  const flatDays = useMemo(
    () => tourCities.flatMap((city) => city.days.map((day) => ({ cityId: city.id, day }))),
    [],
  )

  const currentDayIndex = useMemo(() => {
    const selectedDayIndex = selectedDayByCity[activeCityId] ?? 0
    const cityStartIndex = flatDays.findIndex(
      ({ cityId, day }) => cityId === activeCityId && day.number === selectedDayIndex + 1,
    )
    return cityStartIndex >= 0 ? cityStartIndex : 0
  }, [activeCityId, flatDays, selectedDayByCity])

  const playOneShot = (path, volume = 0.4) => {
    if (!soundEnabled) return
    const clip = new Audio(path)
    clip.volume = volume
    clip.play().catch(() => {
      // Ignore autoplay restrictions until user interacts enough.
    })
  }

  const startLoop = useCallback(() => {
    if (!bgAudioRef.current) {
      bgAudioRef.current = new Audio(SOUND_PATHS.background)
      bgAudioRef.current.loop = true
      bgAudioRef.current.volume = 0.2
    }

    if (SOUND_PATHS.ambient && !ambientAudioRef.current) {
      ambientAudioRef.current = new Audio(SOUND_PATHS.ambient)
      ambientAudioRef.current.loop = true
      ambientAudioRef.current.volume = 0.08
    }

    bgAudioRef.current.play().catch(() => {})
    if (ambientAudioRef.current) ambientAudioRef.current.play().catch(() => {})
  }, [])

  const stopLoop = useCallback(() => {
    if (bgAudioRef.current) bgAudioRef.current.pause()
    if (ambientAudioRef.current) ambientAudioRef.current.pause()
  }, [])

  const handleToggleSound = () => {
    const nextEnabled = !soundEnabled
    setSoundEnabled(nextEnabled)

    // Start audio inside user interaction to avoid autoplay blocking.
    if (nextEnabled && started) startLoop()
    if (!nextEnabled) stopLoop()
  }

  useEffect(() => {
    if (!started) return
    if (soundEnabled) startLoop()
    else stopLoop()
  }, [soundEnabled, started, startLoop, stopLoop])

  useEffect(() => {
    return () => {
      stopLoop()
    }
  }, [stopLoop])

  const triggerPetals = () => {
    const petals = Array.from({ length: 18 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      duration: 1.8 + Math.random() * 1.4,
      size: 10 + Math.random() * 12,
    }))
    setCityPetals(petals)
    window.setTimeout(() => setCityPetals([]), 3500)
  }

  const handleStartJourney = () => {
    setStarted(true)
    playOneShot(SOUND_PATHS.click, 0.55)
    startLoop()
  }

  const handleCityChange = (cityId) => {
    setActiveCityId(cityId)
    triggerPetals()
    playOneShot(SOUND_PATHS.transition, 0.45)
  }

  const handleDaySelect = (cityId, dayIndex) => {
    setSelectedDayByCity((prev) => ({ ...prev, [cityId]: dayIndex }))
    playOneShot(SOUND_PATHS.click, 0.4)
  }

  const handleCowClick = () => {
    setEasterEggState((prev) => ({ ...prev, cowSpin: true }))
    playOneShot(SOUND_PATHS.hover, 0.5)
    window.setTimeout(() => setEasterEggState((prev) => ({ ...prev, cowSpin: false })), 900)
  }

  const handleRickshawClick = () => {
    setEasterEggState((prev) => ({ ...prev, rickshawBounce: true }))
    playOneShot(SOUND_PATHS.click, 0.5)
    window.setTimeout(() => setEasterEggState((prev) => ({ ...prev, rickshawBounce: false })), 750)
  }

  return (
    <div className={`app-shell ${started ? 'journey-started' : 'journey-waiting'}`}>
      {!started ? (
        <LandingScreen
          soundEnabled={soundEnabled}
          onStartJourney={handleStartJourney}
          onToggleSound={handleToggleSound}
          onHover={() => playOneShot(SOUND_PATHS.hover, 0.35)}
        />
      ) : (
        <div className="presentation-wrapper">
          <header className="top-bar">
            <h1>ინდოეთი 2027: გოას დედას შევეცით</h1>
            <SoundToggle
            
              soundEnabled={soundEnabled}
              onToggle={handleToggleSound}
              onHover={() => playOneShot(SOUND_PATHS.hover, 0.25)}
            />
          </header>

          <ProgressIndicator current={currentDayIndex + 1} total={flatDays.length} />

          <RouteTimeline
            cities={tourCities}
            activeCityId={activeCityId}
            onChangeCity={handleCityChange}
            onHover={() => playOneShot(SOUND_PATHS.hover, 0.32)}
          />
          

          <main className="city-sections">
            {tourCities.map((city) => (
              <CitySection
                key={city.id}
                city={city}
                isActive={city.id === activeCityId}
                selectedDayIndex={selectedDayByCity[city.id] ?? 0}
                onSelectDay={(dayIndex) => handleDaySelect(city.id, dayIndex)}
                onHover={() => playOneShot(SOUND_PATHS.hover, 0.25)}
              />
            ))}
          </main>

          <button
            className={`easter-egg cow ${easterEggState.cowSpin ? 'spinny' : ''}`}
            type="button"
            onClick={handleCowClick}
            aria-label="საიდუმლო ღილაკი ძროხისთვის"
          >
            ძროხა-რეჟიმი
            <span role="img" aria-hidden="true">
              🐄
            </span>
          </button>

          <button
            className={`easter-egg rickshaw ${easterEggState.rickshawBounce ? 'bouncy' : ''}`}
            type="button"
            onClick={handleRickshawClick}
            aria-label="საიდუმლო რიქშას ღილაკი"
          >
            ზუმ ზუმ
            <span role="img" aria-hidden="true">
              🛺
            </span>
          </button>

          <div className="petal-layer" aria-hidden="true">
            {cityPetals.map((petal) => (
              <span
                key={petal.id}
                className="petal"
                style={{
                  left: `${petal.left}%`,
                  animationDelay: `${petal.delay}s`,
                  animationDuration: `${petal.duration}s`,
                  width: `${petal.size}px`,
                  height: `${petal.size * 0.7}px`,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App

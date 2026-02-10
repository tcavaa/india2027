import SoundToggle from './SoundToggle'

function LandingScreen({ onStartJourney, onHover, soundEnabled, onToggleSound }) {
  return (
    <section className="landing-screen">
      <div className="mandala mandala-left" aria-hidden="true" />
      <div className="mandala mandala-right" aria-hidden="true" />

      <p className="pre-title">ოპერაცია: გოას დედას შევეცით</p>
      <h1>ინდოეთის ტური 🇮🇳 - ქაოსის საწინდარი</h1>
      <p className="landing-subtitle">
        სამი გაჩერება. სიგიჟე, ქაოსი, სიმშვიდე. ნული გარანტია, რომ გრაფიკს ბოლომდე დავიცავთ.
      </p>

      <div className="travel-line" aria-hidden="true">
        <span className="travel-stop">ნიუ-დელი -</span>
        <span className="travel-stop">გოკარნა -</span>
        <span className="travel-stop">შიმლა</span>
        <span className="travel-icon train">🚂</span>
        <span className="travel-icon plane">✈️</span>
      </div>

      <button
        className="start-journey-btn"
        type="button"
        onClick={onStartJourney}
        onMouseEnter={onHover}
      >
        მოგზაურობის დაწყება
      </button>

      <SoundToggle
        soundEnabled={soundEnabled}
        onToggle={onToggleSound}
        onHover={onHover}
        className="landing-sound-toggle"
      />

      <p className="sound-hint">
        ხმა ახლა <strong>{soundEnabled ? 'ჩართულია' : 'გამორთულია'}</strong>.
      </p>
    </section>
  )
}

export default LandingScreen

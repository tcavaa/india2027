function SoundToggle({ soundEnabled, onToggle, onHover, className = '' }) {
  return (
    <button className={`sound-toggle ${className}`.trim()} type="button" onClick={onToggle} onMouseEnter={onHover}>
      <span role="img" aria-hidden="true">
        {soundEnabled ? '🔊' : '🔇'}
      </span>
      ხმა {soundEnabled ? 'ჩართულია' : 'გამორთულია'}
    </button>
  )
}

export default SoundToggle

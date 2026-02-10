import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'

function ImagePlaceholder({ src, cityId }) {
  const [failed, setFailed] = useState(false)
  const [zoomed, setZoomed] = useState(false)

  const label = useMemo(() => {
    const fileName = src.split('/').at(-1) || 'image'
    return fileName.replace(/\.[^.]+$/, '').replaceAll('-', ' ')
  }, [src])

  useEffect(() => {
    if (!zoomed) return undefined

    const onEsc = (event) => {
      if (event.key === 'Escape') setZoomed(false)
    }

    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [zoomed])

  if (failed) {
    return (
      <div className="image-placeholder fallback">
        <p>{label}</p>
        <span>{`ჩააგდე სურათი აქ: /assets/images/${cityId}/`}</span>
      </div>
    )
  }

  return (
    <>
      <div className="image-placeholder" onClick={(event) => event.stopPropagation()}>
        <img src={src} alt={label} loading="lazy" onError={() => setFailed(true)} onClick={() => setZoomed(true)} />
        <span className="image-caption">{label}</span>
      </div>

      {zoomed
        ? createPortal(
            <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={`${label} დიდი ზომით`}>
              <button
                type="button"
                className="image-lightbox-backdrop"
                aria-label="დახურვა"
                onClick={() => setZoomed(false)}
              />
              <figure className="image-lightbox-content">
                <img src={src} alt={label} />
                <figcaption>{label}</figcaption>
                <button type="button" className="image-lightbox-close" onClick={() => setZoomed(false)}>
                  დახურვა
                </button>
              </figure>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}

export default ImagePlaceholder

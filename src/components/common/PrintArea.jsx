import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

/**
 * Opens the browser's print window with only `children` on the paper, then calls `onDone`.
 * See `.print-area` in index.css.
 */
export function PrintArea({ width, children, onDone }) {
  const areaRef = useRef(null)
  const onDoneRef = useRef(onDone)
  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    // React's development mode runs this twice. The cancelled first run must not print.
    let cancelled = false
    const print = async () => {
      const images = [...areaRef.current.querySelectorAll('img')]
      // A missing image must not stop the bill.
      await Promise.all(images.map((image) => image.decode().catch(() => {})))
      if (!cancelled) {
        window.print()
      }
    }
    const handleDone = () => onDoneRef.current()
    window.addEventListener('afterprint', handleDone)
    const timer = setTimeout(print, 50)
    return () => {
      cancelled = true
      clearTimeout(timer)
      window.removeEventListener('afterprint', handleDone)
    }
  }, [])

  return createPortal(
    <div ref={areaRef} className="print-area" style={{ width }}>
      {children}
    </div>,
    document.body,
  )
}

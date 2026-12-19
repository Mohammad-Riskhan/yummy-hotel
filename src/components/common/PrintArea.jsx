import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

/**
 * Opens the browser's print window with only `children` on the paper, then calls `onDone`.
 * See `.print-area` in index.css.
 */
export function PrintArea({ children, onDone }) {
  const onDoneRef = useRef(onDone)
  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const handleDone = () => onDoneRef.current()
    window.addEventListener('afterprint', handleDone)
    // The delay lets React's development mode cancel its extra first run, which would print twice.
    const timer = setTimeout(() => window.print(), 50)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('afterprint', handleDone)
    }
  }, [])

  return createPortal(<div className="print-area">{children}</div>, document.body)
}

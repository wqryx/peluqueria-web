import { useEffect, useRef, useState } from 'react'
import './AnimatedSection.css'

export default function AnimatedSection({ 
  children, 
  className = '', 
  animation = 'fade-up',
  delay = 0,
  threshold = 0.15
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    try {
      if (!ref.current) return;
      
      // Check if IntersectionObserver is supported
      if (typeof IntersectionObserver === 'undefined') {
        setIsVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setIsVisible(true)
              observer.unobserve(entry.target)
            }
          });
        },
        { threshold }
      )

      observer.observe(ref.current)

      return () => {
        if (ref.current) {
          observer.unobserve(ref.current)
        }
      }
    } catch (e) {
      // If anything fails, just show the content
      setIsVisible(true);
    }
  }, [threshold])

  return (
    <div
      ref={ref}
      className={`animated-section ${animation} ${isVisible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

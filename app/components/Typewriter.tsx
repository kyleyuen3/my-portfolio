'use client'

import { useEffect, useState } from 'react'

// Types each phrase, pauses, deletes it and moves to the next.
export default function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(words[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const word = words[index % words.length]
    let delay = deleting ? 40 : 85
    if (!deleting && text === word) delay = index === 0 ? 3200 : 2000
    if (deleting && text === '') delay = 300

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => i + 1)
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, index, words])

  return (
    <span className={className} aria-label={words.join(', ')}>
      <span aria-hidden="true">{text}</span>
    </span>
  )
}

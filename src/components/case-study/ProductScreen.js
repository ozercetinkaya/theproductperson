'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Maximize2, X } from 'lucide-react'

export default function ProductScreen({ name, alt, caption, priority = false }) {
  const dialog = useRef(null)
  const source = `/case-studies/fizzhall/${name}.jpg`
  return <figure className="case-screen">
    <button className="case-screen-open" type="button" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge: ${alt}`}>
      <span className="case-window-bar" aria-hidden="true"><span><i /><i /><i /></span><span>fizzhall.com</span><Maximize2 size={14} /></span>
      <Image src={source} alt={alt} width={1440} height={1000} sizes="(max-width: 760px) 92vw, 1100px" priority={priority} />
    </button>
    {caption && <figcaption>{caption}</figcaption>}
    <dialog ref={dialog} className="case-lightbox" aria-label={alt} onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}>
      <div className="case-lightbox-bar"><span>{alt}</span><button type="button" onClick={() => dialog.current.close()} aria-label="Close enlarged screenshot" autoFocus><X size={24} /></button></div>
      <Image src={source} alt={alt} width={1440} height={1000} sizes="95vw" />
    </dialog>
  </figure>
}

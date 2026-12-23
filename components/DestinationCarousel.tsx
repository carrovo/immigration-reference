'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { countryName } from '@/lib/countries';
import { destinationFor, destinationOrder } from '@/lib/project-presentation';

export function DestinationCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(media.matches);
    const syncVisibility = () => setHidden(document.hidden);
    syncMotion(); syncVisibility();
    media.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      media.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || hidden || reducedMotion) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % destinationOrder.length), 5000);
    return () => window.clearInterval(timer);
  }, [active, paused, hovered, focused, hidden, reducedMotion]);

  function move(offset: number) {
    setActive(index => (index + offset + destinationOrder.length) % destinationOrder.length);
  }

  return (
    <section className="home-hero-visual destination-carousel" aria-label="探索移民目的地" aria-roledescription="轮播"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
      {destinationOrder.map((code, index) => {
        const destination = destinationFor(code);
        return <Link key={code} href={`/projects?country=${code}#project-results`} className={`destination-slide${index === active ? ' is-active' : ''}`}
          aria-label={`探索${countryName(code)}移民项目`} aria-hidden={index !== active} tabIndex={index === active ? 0 : -1}>
          <Image src={destination.image} alt="" fill sizes="(max-width: 760px) 100vw, 560px" priority={index === 0} unoptimized />
          <div className="destination-slide-copy"><small>{destination.english}</small><strong>{countryName(code)}</strong><span>看见向往的生活，探索你的下一程。</span><b>探索项目 <span aria-hidden="true">↗</span></b></div>
        </Link>;
      })}
      <span className="carousel-kicker">YOUR NEXT DESTINATION</span>
      <div className="carousel-controls">
        <div className="carousel-dots" role="group" aria-label="选择目的地">
          {destinationOrder.map((code, index) => <button type="button" key={code} aria-label={`查看${countryName(code)}图片`} aria-pressed={index === active} onClick={() => setActive(index)}><span /></button>)}
        </div>
        <div className="carousel-navigation"><span className="carousel-count" aria-hidden="true">0{active + 1} / 0{destinationOrder.length}</span>
          <button type="button" onClick={() => move(-1)} aria-label="上一个目的地">←</button>
          {!reducedMotion && <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? '开启自动轮播' : '暂停自动轮播'} aria-pressed={paused}>{paused ? '▶' : 'Ⅱ'}</button>}
          <button type="button" onClick={() => move(1)} aria-label="下一个目的地">→</button>
        </div>
      </div>
    </section>
  );
}

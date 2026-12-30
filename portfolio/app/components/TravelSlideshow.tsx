"use client";

import Image from "next/image";
import { useState } from "react";

type TravelPhoto = {
  image: string;
  place: string;
  year: string;
  alt: string;
  // Which part of the photo stays in view when the frame crops it.
  focus: string;
};

// Oldest first. Each image has a small copy in public/travel/thumb.
const travelPhotos: TravelPhoto[] = [
  {
    image: "tongariro-2019",
    place: "Tongariro",
    year: "2019",
    alt: "Golden tussock grass stretching to low hills under heavy cloud",
    focus: "50% 50%",
  },
  {
    image: "kamakura-2022",
    place: "Kamakura",
    year: "2022",
    alt: "Waves breaking on a dark beach as the sun sets over the sea",
    focus: "50% 45%",
  },
  {
    image: "london-2022",
    place: "London",
    year: "2022",
    alt: "The Thames at dusk with the London Eye and Big Ben",
    focus: "100% 50%",
  },
  {
    image: "wengen-2024",
    place: "Wengen",
    year: "2024",
    alt: "Snow-covered mountains above the wooden houses of an alpine village",
    focus: "50% 50%",
  },
  {
    image: "salzburg-2024",
    place: "Salzburg",
    year: "2024",
    alt: "The domes and rooftops of Salzburg beside the river, seen from above",
    focus: "50% 60%",
  },
  {
    image: "berlin-2024",
    place: "Berlin",
    year: "2024",
    alt: "Sculpted angels holding a crown in an ornate palace hall",
    focus: "50% 45%",
  },
  {
    image: "singapore-2024",
    place: "Singapore",
    year: "2024",
    alt: "Cars on an expressway between apartment towers at dusk",
    focus: "50% 50%",
  },
  {
    image: "denver-2025",
    place: "Denver",
    year: "2025",
    alt: "Clouds at sunset reflected in a still lake",
    focus: "50% 45%",
  },
  {
    image: "singapore-2025",
    place: "Singapore",
    year: "2025",
    alt: "Palm trees and deck chairs beside a swimming pool",
    focus: "50% 25%",
  },
  {
    image: "new-york-2026",
    place: "New York",
    year: "2026",
    alt: "Stone arches and a round skylight in a domed ceiling",
    focus: "50% 45%",
  },
];

export default function TravelSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = travelPhotos[activeIndex];

  return (
    <section aria-labelledby="travel-title" className="photography scroll-reveal">
      <h2 id="travel-title">Photography</h2>

      <div className="slides photography-slides">
        <div className="slides-images">
          {travelPhotos.map((photo, index) => (
            <Image
              alt={photo.alt}
              aria-hidden={index !== activeIndex}
              className={index === activeIndex ? "slide slide-active" : "slide"}
              fill
              key={photo.image}
              src={`/travel/${photo.image}.webp`}
              style={{ objectPosition: photo.focus }}
            />
          ))}
        </div>
      </div>

      <div className="photo-chooser">
        <div aria-live="polite" className="slides-caption">
          <div key={activeIndex}>
            <h3>{activePhoto.place}</h3>
            <p>{activePhoto.year}</p>
          </div>
        </div>
        <div aria-label="Choose a photo" className="photo-picker" role="group">
          {travelPhotos.map((photo, index) => (
            <button
              aria-label={`Show ${photo.place}, ${photo.year}`}
              aria-pressed={index === activeIndex}
              key={photo.image}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <Image
                alt=""
                height={74}
                src={`/travel/thumb/${photo.image}.webp`}
                width={100}
              />
            </button>
          ))}
        </div>
      </div>

      <p className="photography-text">
        Most of my photos come from traveling and living in different parts of
        the world. I like to slow down and look for the small details that
        make each place feel different, and photography gives me a way to keep
        them.
      </p>
    </section>
  );
}

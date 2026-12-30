"use client";

import Image from "next/image";
import { useState } from "react";

type Movie = {
  title: string;
  year: string;
  director: string;
  image: string;
  // Which part of the still stays in view, from left (0%) to right (100%).
  focus: string;
  // Where a long title breaks on the label.
  titleLines?: [string, string];
};

const movies: Movie[] = [
  {
    title: "La La Land",
    year: "2016",
    director: "Damien Chazelle",
    image: "la-la-land",
    focus: "47%",
  },
  {
    title: "The Dark Knight",
    year: "2008",
    director: "Christopher Nolan",
    image: "the-dark-knight",
    focus: "42%",
    titleLines: ["The Dark", "Knight"],
  },
  {
    title: "In the Mood for Love",
    year: "2000",
    director: "Wong Kar-wai",
    image: "in-the-mood-for-love",
    focus: "47%",
    titleLines: ["In the Mood", "for Love"],
  },
  {
    title: "F1: The Movie",
    year: "2025",
    director: "Joseph Kosinski",
    image: "f1-the-movie",
    focus: "42%",
  },
  {
    title: "Interstellar",
    year: "2014",
    director: "Christopher Nolan",
    image: "interstellar",
    focus: "74%",
  },
  {
    title: "Inception",
    year: "2010",
    director: "Christopher Nolan",
    image: "inception",
    focus: "50%",
  },
  {
    title: "Project Hail Mary",
    year: "2026",
    director: "Phil Lord, Christopher Miller",
    image: "project-hail-mary",
    focus: "60%",
    titleLines: ["Project", "Hail Mary"],
  },
  {
    title: "Robot Dreams",
    year: "2023",
    director: "Pablo Berger",
    image: "robot-dreams",
    focus: "66%",
  },
  {
    title: "Love Letter",
    year: "1995",
    director: "Shunji Iwai",
    image: "love-letter",
    focus: "47%",
  },
  {
    title: "The Prestige",
    year: "2006",
    director: "Christopher Nolan",
    image: "the-prestige",
    focus: "80%",
  },
];

export default function MovieSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMovie = movies[activeIndex];
  const [firstLine, secondLine] = activeMovie.titleLines ?? [];

  return (
    <section aria-labelledby="movies-title" className="movies scroll-reveal">
      <h2 id="movies-title">Movies</h2>

      <div className="slides movies-slides">
        <div className="slides-images">
          {movies.map((movie, index) => (
            <Image
              alt={`Still from ${movie.title}`}
              aria-hidden={index !== activeIndex}
              className={index === activeIndex ? "slide slide-active" : "slide"}
              fill
              key={movie.image}
              src={`/movie/still/${movie.image}.webp`}
              style={{ objectPosition: `${movie.focus} 50%` }}
            />
          ))}
        </div>
        <div aria-live="polite" className="slides-caption">
          <div key={activeIndex}>
            <h3>
              {firstLine ? (
                <>
                  {firstLine} <br />
                  {secondLine}
                </>
              ) : (
                activeMovie.title
              )}
            </h3>
            <p>
              {activeMovie.director}, {activeMovie.year}
            </p>
          </div>
        </div>
      </div>

      <div aria-label="Choose a movie" className="movie-picker" role="group">
        {movies.map((movie, index) => (
          <button
            aria-pressed={index === activeIndex}
            className="filter"
            key={movie.title}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            {movie.title}
          </button>
        ))}
      </div>

      <p className="movies-text">
        Movies are one of my favorite ways to experience new worlds and
        perspectives. I&apos;m especially drawn to Christopher Nolan&apos;s
        intricate storytelling and Wong Kar-wai&apos;s intimate, visually
        expressive work. Their movies remind me how much pacing, atmosphere,
        and small details can shape the way a story feels.
      </p>
    </section>
  );
}

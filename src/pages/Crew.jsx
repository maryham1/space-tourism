import PageNav from "../components/PageNav";
import { useComponent } from "../context/ComponentContext";
import styles from "./Crew.module.css";
import { useState } from "react";
const crew = [
  {
    name: "Douglas Hurley",
    images: {
      png: "/crew/image-douglas-hurley.png",
      webp: "/crew/image-douglas-hurley.webp",
    },
    role: "Commander",
    bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
  },
  {
    name: "Mark Shuttleworth",
    images: {
      png: "/crew/image-mark-shuttleworth.png",
      webp: "/crew/image-mark-shuttleworth.webp",
    },
    role: "Mission Specialist",
    bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
  },
  {
    name: "Victor Glover",
    images: {
      png: "/crew/image-victor-glover.png",
      webp: "/crew/image-victor-glover.webp",
    },
    role: "Pilot",
    bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer.",
  },
  {
    name: "Anousheh Ansari",
    images: {
      png: "/crew/image-anousheh-ansari.png",
      webp: "/crew/image-anousheh-ansari.webp",
    },
    role: "Flight Engineer",
    bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.",
  },
];

function Crew() {
  const { dispatch, index } = useComponent();
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const handleTouchMove = (e) => {
    if (!e.targetTouches) return; // skip if not a touch event
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchStart = (e) => {
    if (!e.targetTouches) return;
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;

    if (distance > 50) {
      dispatch({ type: "next" }); // swipe left → next
    }

    if (distance < -50) {
      dispatch({ type: "prev" }); // swipe right → prev
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleMouseDown = (e) => setTouchStart(e.clientX);
  const handleMouseMove = (e) => touchStart !== null && setTouchEnd(e.clientX);
  const handleMouseUp = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;
    if (Math.abs(distance) > 50)
      dispatch({ type: distance > 0 ? "next" : "prev" });
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <main className={styles.crewBackground}>
      <PageNav />
      <p className={styles.crew}>02 meet your crew</p>
      <section
        className={styles.slider}
        style={{ transform: `translateX(-${index * 100}%)` }}
        onClick={() => console.log("clicked")}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchMove}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {crew.map((memeber, i) => (
          <section className={styles.slide} key={i}>
            <div className={styles.text}>
              <p className={styles.p}>{memeber.role}</p>
              <h1>{memeber.name}</h1>

              <p className={styles.about}>{memeber.bio}</p>
            </div>
            <img src={memeber.images.png} alt={memeber.name} />
          </section>
        ))}
      </section>
      <div className={styles.dots}>
        {crew.map((_, i) => (
          <span
            key={i}
            className={index === i ? styles.active : ""}
            onClick={() => dispatch({ type: "goTo", payload: i })}
          ></span>
        ))}
      </div>
    </main>
  );
}

export default Crew;

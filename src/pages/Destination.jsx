import DestinationList from "../components/DestinationList";
import PageNav from "../components/PageNav";
import { useComponent } from "../context/ComponentContext";
import styles from "./Destination.module.css";

function Destination() {
  const { dispatch, status } = useComponent();

  return (
    <main className={styles.destBackground}>
      <PageNav />
      <section className={styles.destSection}>
        <div className={styles.section1}>
          <p className={styles.destAlignment}>01 pick your destination</p>
          {status === "moon" && (
            <img
              src="/destination/image-moon.png"
              className={styles.spaceShip}
            />
          )}
          {status === "mar" && (
            <img
              src="/destination/image-mars.png"
              className={styles.spaceShip}
            />
          )}
          {status === "europa" && (
            <img
              src="/destination/image-europa.png"
              className={styles.spaceShip}
            />
          )}
          {status === "titan" && (
            <img
              src="/destination/image-titan.png"
              className={styles.spaceShip}
            />
          )}
        </div>
        <div className={styles.divv}>
          <ul className={styles.lists}>
            <li onClick={() => dispatch({ type: "moon" })}>Moon</li>
            <li onClick={() => dispatch({ type: "mar" })}>Mars</li>
            <li onClick={() => dispatch({ type: "europa" })}>Europa</li>
            <li onClick={() => dispatch({ type: "titan" })}>Titan</li>
          </ul>

          {status === "moon" && (
            <DestinationList>
              <div className={styles.moonSection}>
                <h1>Moon</h1>
                <p className={styles.lineHeight}>
                  See our planet as you’ve never seen it before. A perfect
                  relaxing trip away to help regain perspective and come back
                  refreshed. While you’re there, take in some history by
                  visiting the Luna 2 and Apollo 11 landing sites.
                </p>
                <p className={styles.straightLine}></p>
                <div className={styles.distanceEst}>
                  <div className={styles.lineHeight1}>
                    <p className={styles.distanceFont}>avg distance</p>
                    <p className={styles.distanceNum}>384,400 km</p>
                  </div>
                  <div className={styles.lineHeight1}>
                    <p className={styles.distanceFont}>est. travel time</p>
                    <p className={styles.distanceNum}>3 days</p>
                  </div>
                </div>
              </div>
            </DestinationList>
          )}
          {status === "mar" && (
            <DestinationList>
              <div className={styles.moonSection}>
                <h1>Mars</h1>
                <p className={styles.lineHeight}>
                  Don’t forget to pack your hiking boots. You’ll need them to
                  tackle Olympus Mons, the tallest planetary mountain in our
                  solar system. It’s two and a half times the size of Everest!
                </p>
                <p className={styles.straightLine}></p>
                <div className={styles.distanceEst}>
                  <div className={styles.lineHeight1}>
                    <p className={styles.distanceFont}>avg distance</p>
                    <p className={styles.distanceNum}>225 mil. km</p>
                  </div>
                  <div className={styles.lineHeight1}>
                    <p className={styles.distanceFont}>est. travel time</p>
                    <p className={styles.distanceNum}>9 months</p>
                  </div>
                </div>
              </div>
            </DestinationList>
          )}
          {status === "europa" && (
            <DestinationList>
              <div className={styles.moonSection}>
                <h1>europa</h1>
                <p className={styles.lineHeight}>
                  The smallest of the four Galilean moons orbiting Jupiter,
                  Europa is a winter lover’s dream. With an icy surface, it’s
                  perfect for a bit of ice skating, curling, hockey, or simple
                  relaxation in your snug wintery cabin.
                </p>
                <p className={styles.straightLine}></p>
                <div className={styles.distanceEst}>
                  <div className={styles.lineHeight1}>
                    <p className={styles.distanceFont}>avg distance</p>
                    <p className={styles.distanceNum}>628 mil. km</p>
                  </div>
                  <div className={styles.lineHeight1}>
                    <p className={styles.distanceFont}>est. travel time</p>
                    <p className={styles.distanceNum}>3 years</p>
                  </div>
                </div>
              </div>
            </DestinationList>
          )}
          {status === "titan" && (
            <DestinationList>
              <div className={styles.moonSection}>
                <h1>titan</h1>
                <p className={styles.lineHeight}>
                  The only moon known to have a dense atmosphere other than
                  Earth, Titan is a home away from home (just a few hundred
                  degrees colder!). As a bonus, you get striking views of the
                  Rings of Saturn.
                </p>
                <p className={styles.straightLine}></p>
                <div className={styles.distanceEst}>
                  <div className={styles.lineHeight1}>
                    <p className={styles.distanceFont}>avg distance</p>
                    <p className={styles.distanceNum}>1.6 bil. km</p>
                  </div>
                  <div className={styles.lineHeight1}>
                    <p className={styles.distanceFont}>est. travel time</p>
                    <p className={styles.distanceNum}>7 years</p>
                  </div>
                </div>
              </div>
            </DestinationList>
          )}
        </div>
      </section>
    </main>
  );
}

export default Destination;

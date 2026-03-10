import { useState } from "react";
import PageNav from "../components/PageNav";
import { useComponent } from "../context/ComponentContext";
import styles from "./Technology.module.css";

function Technology() {
  const { dispatch, divStatus } = useComponent();

  return (
    <main className={styles.techBackground}>
      <PageNav />
      <p className={styles.launch}>03 space luanch</p>
      <section className={styles.techSection}>
        <div className={styles.firstSection}>
          <div className={styles.numberDiv}>
            <div
              className={`${styles.numDiv} ${divStatus === "div1" ? `${styles.numDiv1}` : ""} `}
              onClick={() => dispatch({ type: "div1" })}
            >
              1
            </div>
            <div
              className={`${styles.numDiv} ${divStatus === "div2" ? `${styles.numDiv1}` : ""} `}
              onClick={() => dispatch({ type: "div2" })}
            >
              2
            </div>
            <div
              className={`${styles.numDiv} ${divStatus === "div3" ? `${styles.numDiv1}` : ""} `}
              onClick={() => dispatch({ type: "div3" })}
            >
              {" "}
              3
            </div>
          </div>
          {divStatus === "div1" && (
            <div className={styles.vehicleInfo}>
              <h2>
                The termilogy… <span>Launch vehicle</span>
              </h2>
              <p>
                A launch vehicle or carrier rocket is a rocket-propelled vehicle
                used to carry a payload from Earth's surface to space, usually
                to Earth orbit or beyond. Our WEB-X carrier rocket is the most
                powerful in operation. Standing 150 metres tall, it's quite an
                awe-inspiring sight on the launch pad!
              </p>
            </div>
          )}

          {divStatus === "div2" && (
            <div className={styles.vehicleInfo}>
              <h2>
                The termilogy… <span>spaceport</span>
              </h2>
              <p>
                A spaceport or cosmodrome is a site for launching (or receiving)
                spacecraft, by analogy to the seaport for ships or airport for
                aircraft. Based in the famous Cape Canaveral, our spaceport is
                ideally situated to take advantage of the Earth’s rotation for
                launch.
              </p>
            </div>
          )}
          {divStatus === "div3" && (
            <div className={styles.vehicleInfo}>
              <h2>
                The termilogy… <span>space capsule</span>
              </h2>
              <p>
                A space capsule is an often-crewed spacecraft that uses a
                blunt-body reentry capsule to reenter the Earth's atmosphere
                without wings. Our capsule is where you'll spend your time
                during the flight. It includes a space gym, cinema, and plenty
                of other activities to keep you entertained.
              </p>
            </div>
          )}
        </div>

        <div>
          {divStatus === "div1" && (
            <picture>
              <source
                media="(max-width:476px)"
                srcSet="/technology/image-launch-vehicle-landscape.jpg"
              />
              <img
                src="/technology/image-launch-vehicle-portrait.jpg"
                className={styles.img }
              />
            </picture>
          )}
          {divStatus === "div2" && (
            <picture>
              <source
                media="(max-width:476px)"
                srcSet="/technology/image-spaceport-landscape.jpg"
              />
              <img
                src="/technology/image-spaceport-portrait.jpg"
                className={styles.img}
              />
            </picture>
          )}
          {divStatus === "div3" && (
            <picture>
              <source
                media="(max-width:476px)"
                srcSet="/technology/image-space-capsule-landscape.jpg"
              />
              <img
                src="/technology/image-space-capsule-portrait.jpg"
                className={styles.img}
              />
            </picture>
          )}
        </div>
      </section>
    </main>
  );
}

export default Technology;

import styles from "./Home.module.css";

import PageNav from "../components/PageNav";

function Home() {
  return (
    <main className={styles.homeBackground}>
      <PageNav />

      <section className={styles.homeSection}>
        <div className={styles.homeIntro}>
          <p className={styles.firstParagrap}>
            so, you want to travel to <span>Space</span>
          </p>
          <p className={styles.homeParagraph}>
            Let's face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we'll give you a truly out of this
            world experience!
          </p>
        </div>
        <div>
          <div className={styles.explore}>
            <h1>Explore</h1>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;

"use client";

import Image from "next/image";
import styles from "./FuturisticCity.module.css";


export default function FuturisticCity() {
    return(
        <>
      <div className={styles.baseHourGlass}>
          <Image
            src="/BaseHourGlass.svg"
            alt="Base Hour Glass"
            fill
            priority
          />
        </div>

        {/* Background Buildings 1 */}
        <div className={styles.bgBuildings1}>
          <Image
            src="/BGBuildings1.svg"
            alt="Background Buildings 1"
            fill
            priority
          />
        </div>

        {/* Background Buildings 2 */}
        <div className={styles.bgBuildings2}>
          <Image
            src="/BGBuildings2.svg"
            alt="Background Buildings 2"
            fill
            priority
          />
        </div>

        {/* Train */}
        <div className={styles.train}>
          <Image
            src="/Train.svg"
            alt="Train"
            fill
            priority
          />
        </div>

        {/* Bridge */}
        <div className={styles.bridge}>
          <Image
            src="/Bridge.svg"
            alt="Bridge"
            fill
            priority
          />
        </div>

        {/* Foreground Road */}
        <div className={styles.foreGroundRoad}>
          <Image
            src="/ForeGroundRoad.svg"
            alt="Foreground Road"
            fill
            priority
          />
        </div>
        </>
    );
  
}


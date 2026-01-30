"use client";
import Image from "next/image";
import HeroSection from "../HeroSection";
import FuturisticCity from "../FuturisticCity";
import styles from "./HomePage.module.css";

export default function HomePage() {
  return (
    <main className={styles.homePage}>
      <HeroSection />
      <div className="MiddleSection">
        {/* Upper Cloud */}
        <div className={styles.uppercloud}>
          <Image
            src="/Uppercloud.svg"
            alt="Upper Cloud"
            fill
            priority
          />
        </div>
         <div className={styles.fallingPeople1}>
          <Image
            src="/fallingPeople1.svg"
            alt="Falling People 1"
            fill
            priority
          />
        </div>

        {/* Falling People 2 */}
        <div className={styles.fallingPeople2}>
          <Image
            src="/fallingPeople2.svg"
            alt="Falling People 2"
            fill
            priority
          />
        </div>

        {/* Purple Clouds */}
        <div className={styles.purpleClouds}>
          <Image
            src="/PurpleClouds.svg"
            alt="Purple Clouds"
            fill
            priority
          />
        </div>
      </div>
      <FuturisticCity />
    </main>
  );
}
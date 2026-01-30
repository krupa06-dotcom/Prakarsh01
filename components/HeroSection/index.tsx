"use client";

import Image from "next/image";
import styles from "./HeroSection.module.css";
       function TitleParkarsh() {
        return (
        <>
        {/* Title */}
        <div className={styles.title}>
          <Image
            src="/TITLE_Prakarsh.svg"
            alt="Prakarsh Title"
            fill
            priority
          />
        </div>

        {/* Title Clouds */}
        <div className={styles.titleClouds}>
          <div className={styles.titleCloudLeft}>
            <Image
              src="/TitleCloudLeft.svg"
              alt="Title Cloud Left"
              fill
              priority
            />
          </div>
          <div className={styles.titleCloudMiddle}>
            <Image
              src="/TitleCloudMiddle.svg"
              alt="Title Cloud Middle"
              fill
              priority
            />
          </div>
          <div className={styles.titleCloudRight}>
            <Image
              src="/TitleCloudRight.svg"
              alt="Title Cloud Right"
              fill
              priority
            />
          </div>
        </div>
        </>)
        
       }
export default function HeroSection() {
  return (
    <section className={styles.frame}>
      {/* Hero Section */}
      <div className="HeroSection">
        {/* Top Hour Glass */}
        <div className={styles.topHourGlass}>
          <Image
            src="/TopHourGlass.svg"
            alt="Top Hour Glass"
            fill
            priority
          />
        </div>

        {/* Navbar */}
        <div className={styles.navbarWrapper}>
          <div className={styles.navbarContent}>
            <div className={styles.navbarLogo}>
              <Image
                src="/logo.svg"
                alt="Prakarsh Logo"
                width={40}
                height={40}
              />
            </div>
            <nav className={styles.navbarLinks}>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#events">Events</a>
            </nav>
            <button className={styles.navbarCta}>Register Now</button>
          </div>
        </div>

        {/* Left Border */}
        <div className={styles.leftBorder}>
          <Image
            src="/LeftHourGlassFrame.svg"
            alt="Left Border"
            fill
            priority
          />
        </div>

        {/* Right Border */}
        <div className={styles.rightBorder}>
          <Image
            src="/RightHourGlassFrame.svg"
            alt="Right Border"
            fill
            priority
          />
        </div>

        {/* Stars */}
        <div className={styles.stars}>
          <Image
            src="/Stars.svg"
            alt="Stars Background"
            fill
            priority
          />
        </div>

        {/* Geometrical Circle */}
        <div className={styles.geomatricalCircle}>
          <Image
            src="/GeomatricalCircleGrid.svg"
            alt="Geometrical Circle Grid"
            fill
            priority
          />
        </div>


        {/* Water Mill Dhaval */}
        <div className={styles.waterMillParent}>
          <Image
            id="static-water-pipe"
            src="/assets/StaticWaterPipe.svg"
            alt="StaticWaterPipe"
            fill
            priority
          />
          <Image
            id="watermill-static"
            src="/assets/WaterMillStatic.svg"
            alt="WaterMillStatic"
            fill
            priority
          />
          <Image
            id="rotating-part-1"
            src="/assets/RotaingPart.svg"
            alt="RotatingPart"
            fill
            priority
          />
          <Image
            id="rotating-part-2"
            src="/assets/RotatingPart.svg"
            alt="RotatingPart"
            fill
            priority
          />
          <Image
            id="water-flow"
            src="/assets/Water.svg"
            alt="Water"
            fill
            priority
          />
        </div>

        {/* Main Element */}
        <div className={styles.MainElement}>
          <Image
            src="/MainElement.svg"
            alt=" Main Element"
            fill
            priority
          />
        </div>

        {/* Babbage */}
        <div className={styles.babbage}>
          <Image
            src="/Babbage3people.svg"
            alt="Babbage People"
            fill
            priority
          />
        </div>

        {/* Union */}
        <div className={styles.union}>
          <Image
            src="/Union.svg"
            alt="Union Water Wheel Base"
            fill
            priority
          />
        </div>

        {/* Water Mill Rotating */}
        <div className={styles.waterMillRotating}>
          <Image
            src="/WaterMillRotating.svg"
            alt="Water Mill Rotating"
            fill
            priority
          />
        </div>

        {/* Wind Wheel */}
        <div className={styles.windWheel}>
          <Image
            src="/Group19.svg"
            alt="Wind Wheel"
            fill
            priority
          />
        </div>

        {/* Water */}
        <div className={styles.water}>
          <Image
            src="/Water.svg"
            alt="Water"
            fill
            priority
          />
        </div>

        {/* Element Base Clouds */}
        <div className={styles.elementBaseClouds}>
          <Image
            src="/ElementBaseClouds.svg"
            alt="Element Base Clouds"
            fill
            priority
          />
        </div>
      </div>     
    </section>
  );
}

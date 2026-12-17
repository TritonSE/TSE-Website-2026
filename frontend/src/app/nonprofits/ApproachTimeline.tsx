"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./NonprofitsPage.module.css";

interface ApproachStep {
  period: string;
  number: number;
  title: string;
  description: string;
}

const steps: ApproachStep[] = [
  {
    period: "MAY - AUGUST",
    number: 1,
    title: "Outreach & Onboarding",
    description:
      "We start by getting to know your organization, your mission, and your vision. Then, we brainstorm what TSE can build for you. Afterwards, a product manager will work closely with you to determine the direction of your project.",
  },
  {
    period: "SEPTEMBER - DECEMBER",
    number: 2,
    title: "Requirements Drafting & Design",
    description:
      "Your product manager works with you to identify your priorities and requirements for an initial version of your product and puts it into writing. We assign designers to your project, who put together the visual blueprint of what the first version of your product will look like.",
  },
  {
    period: "JANUARY - JUNE",
    number: 3,
    title: "Development",
    description:
      "Finally, the development team starts working! Led by their engineering manager, the developers will communicate closely with the designers to iteratively develop your product. We aim to have the final product in your hands by the end of the school year in June.",
  },
];

export default function ApproachTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const updateActiveStep = () => {
      const triggerY = window.innerHeight * 0.55;
      let nextIndex = 0;

      rowRefs.current.forEach((row, index) => {
        if (!row) {
          return;
        }
        const rect = row.getBoundingClientRect();
        if (rect.top <= triggerY) {
          nextIndex = index;
        }
      });

      setActiveIndex(nextIndex);
    };

    updateActiveStep();
    window.addEventListener("scroll", updateActiveStep, { passive: true });
    window.addEventListener("resize", updateActiveStep);

    return () => {
      window.removeEventListener("scroll", updateActiveStep);
      window.removeEventListener("resize", updateActiveStep);
    };
  }, []);

  const progressPercent = (activeIndex / (steps.length - 1)) * 100;

  return (
    <div className={styles.approachTimeline}>
      <div className={styles.approachLine} aria-hidden="true">
        <div
          className={styles.approachLineFill}
          style={{ height: `${progressPercent}%` }}
        />
      </div>

      {steps.map((step, index) => {
        const isReached = index <= activeIndex;
        const isCurrent = index === activeIndex;

        return (
          <div
            key={step.number}
            ref={(el) => {
              rowRefs.current[index] = el;
            }}
            className={styles.approachRow}
          >
            <div
              className={`${styles.approachDot} ${
                isReached ? styles.approachDotActive : ""
              }`}
              aria-hidden="true"
            />
            <div
              className={`${styles.approachCard} ${
                isCurrent ? styles.approachCardActive : ""
              }`}
            >
              <p className={styles.approachEyebrow}>{step.period}</p>
              <h3 className={styles.approachTitle}>
                {step.number}. {step.title}
              </h3>
              <p className={styles.approachDescription}>{step.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

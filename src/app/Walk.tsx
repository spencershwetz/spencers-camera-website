"use client";

import { useTutorial } from "./useTutorial";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./Walk.module.css";

export type Frame = {
  src: string;
  alt: string;
  title: string;
  copy: string;
  point?: [number, number];
};

function Phone({ frame, enlarge }: { frame: Frame; enlarge: () => void }) {
  return (
    <button type="button" className={styles.shot} onClick={enlarge} aria-label={"Enlarge " + frame.alt}>
      <Image key={frame.src} src={frame.src} width={784} height={1600} unoptimized alt={frame.alt} />
      {frame.point && (
        <span className={styles.displayArea} aria-hidden="true">
          <span style={{ left: frame.point[0] + "%", top: frame.point[1] + "%" }} />
        </span>
      )}
    </button>
  );
}

export function Walk({ frames, label, tutorial }: { frames: Frame[]; label: string; tutorial: string }) {
  const [index, select] = useState(0);
  const [detail, setDetail] = useState<Frame>();
  const dialog = useRef<HTMLDialogElement>(null);
  const steps = useTutorial(tutorial);
  const frame = frames[index];

  useEffect(() => {
    const list = steps.current!;
    const rows = Array.from(list.children);
    function update() {
      const middle = window.innerHeight * 0.46;
      const next = rows.findIndex(row => row.getBoundingClientRect().bottom > middle);
      select(next < 0 ? rows.length - 1 : next);
    }
    const observer = new ResizeObserver(update);
    observer.observe(list);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [steps]);

  function jump(i: number) {
    const row = steps.current?.children[i] as HTMLElement | undefined;
    row?.focus({ preventScroll: true });
    row?.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function zoom(selected: Frame) {
    setDetail(selected);
    dialog.current?.showModal();
  }

  return (
    <div data-walk="" className={styles.walk} role="group" aria-label={label}>
      <nav className={styles.progress} aria-label={label + " steps"}>
        {frames.map(({ title }, i) => (
          <button type="button" key={title} aria-current={index === i ? "step" : undefined}
            onClick={() => jump(i)}>
            <b>0{i + 1}</b> <span>{title}</span>
          </button>
        ))}
      </nav>
      <div className={styles.story}>
        <div className={styles.viewer}>
          <Phone frame={frame} enlarge={() => zoom(frame)} />
          <span>Tap to enlarge</span>
        </div>
        <div ref={steps} className={styles.steps}>
          {frames.map((item, i) => (
            <div key={item.title} tabIndex={-1} className={styles.step}>
              <small>Step 0{i + 1} / 0{frames.length}</small>
              <h3>{item.title}</h3>
              <div className={styles.copy}>{item.copy}</div>
              <Phone frame={item} enlarge={() => zoom(item)} />
              <div className={styles.controls}>
                {i > 0 && <button type="button" aria-label="Previous step" onClick={() => jump(i - 1)}>↑ Back</button>}
                {i + 1 < frames.length && <button type="button" aria-label="Next step" onClick={() => jump(i + 1)}>Next ↓</button>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className={styles.zoom} aria-label={detail?.title} onClick={() => dialog.current?.close()}>
        {detail && <Image src={detail.src} width={784} height={1600} unoptimized alt={detail.alt} />}
        <button type="button" aria-label="Close screenshot">×</button>
      </dialog>
    </div>
  );
}

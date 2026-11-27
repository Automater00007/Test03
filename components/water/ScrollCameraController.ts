import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type JourneyState = {
  target: number;
  current: number;
};

/** Pins the section and turns scroll position into a 0→1 journey progress. */
export class ScrollCameraController {
  private trigger: ScrollTrigger | null = null;

  constructor(section: HTMLElement, state: JourneyState) {
    gsap.registerPlugin(ScrollTrigger);
    this.trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${window.innerHeight * 3}`,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        state.target = self.progress;
      },
    });
  }

  refresh() {
    ScrollTrigger.refresh();
  }

  dispose() {
    this.trigger?.kill();
    this.trigger = null;
  }
}

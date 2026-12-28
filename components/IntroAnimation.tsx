import { companies } from "@/content/companies";
import { CompanyLogo } from "./CompanyLogo";

/*
 * One blue square splits into the four companies, the GS letters slide out, the company logos appear,
 * then the panel lifts. This runs as a small inline script so it starts before anything else loads
 * and never holds up the page behind it. It plays once per browser session.
 */
const script = `(() => {
  const box = document.getElementById("intro");
  let seen = false;
  try { seen = !!sessionStorage.getItem("gs-intro"); sessionStorage.setItem("gs-intro", "1"); } catch {}
  if (seen || !box.animate || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  box.setAttribute("data-on", "");
  const E = "cubic-bezier(.7,0,.2,1)";
  const run = (e, k, delay, duration, easing = E) => e.animate(k, { delay, duration, easing, fill: "both" });
  const T = (x, y) => "translate(" + x + "px," + y + "px)";
  const [av, sec, dig, it] = box.querySelectorAll("rect[fill]"), d = 8.935;
  // All four start as one blue square at the centre, then separate.
  [[av, -d, -d], [sec, d, -d], [dig, -d, d], [it, d, d]].forEach(([q, x, y]) => run(q, [{ transform: T(x, y) }, { transform: T(0, 0) }], 450, 750));
  [av, sec, dig].forEach((q) => run(q, [{ visibility: "hidden" }, { visibility: "visible" }], 430, 1, "step-end"));
  run(it, [{ opacity: 0 }, { opacity: 1 }], 60, 320, "ease-out");
  // The squares move aside as GS slides out next to them.
  run(box.querySelector("svg"), [{ transform: "translateX(-35.27%)" }, { transform: "none" }], 1150, 850);
  run(document.getElementById("igs"), [{ transform: T(58, 0) }, { transform: T(0, 0) }], 1150, 850);
  box.querySelectorAll("li").forEach((l, i) => run(l, [{ opacity: 0, transform: T(0, 8) }, { opacity: 1, transform: T(0, 0) }], 1800 + i * 80, 450, "cubic-bezier(.2,0,0,1)"));
  // The panel lifts to show the site.
  let over = false;
  const hide = () => box.removeAttribute("data-on");
  const lift = (ms) => {
    if (over) return;
    over = true;
    run(box, [{ transform: "none" }, { transform: "translateY(-100%)" }], 0, ms).onfinish = hide;
    setTimeout(hide, ms + 400);
  };
  const skip = () => lift(350);
  setTimeout(() => lift(750), 3000);
  box.onclick = skip;
  addEventListener("keydown", skip, { once: true });
  ["wheel", "touchmove", "scroll"].forEach((name) => addEventListener(name, skip, { once: true, passive: true }));
})()`;

const squares = [
  { x: 82.06, y: 20.47, fill: "#21A98F" },
  { x: 64.19, y: 20.47, fill: "#9CCB3B" },
  { x: 82.06, y: 2.6, fill: "#E63E31" },
  { x: 64.19, y: 2.6, fill: "#114A9F" },
];

export function IntroAnimation() {
  return (
    <>
      <div
        id="intro"
        aria-hidden="true"
        suppressHydrationWarning
        className="fixed inset-0 z-50 hidden cursor-pointer place-content-center justify-items-center gap-[clamp(56px,6.4vw,88px)] bg-white will-change-transform data-on:grid"
      >
        <svg viewBox="0 0 91 32" className="block w-[min(50vw,290px)] overflow-visible">
          <clipPath id="ic">
            <rect x="-1" y="-1" width="57.4" height="34" />
          </clipPath>
          <g clipPath="url(#ic)">
            <use id="igs" href="#gs" width="56" height="32" />
          </g>
          {squares.map((square) => (
            <rect key={square.fill} width="8.94" height="8.94" {...square} />
          ))}
        </svg>
        <ul
          className="flex items-start gap-x-[clamp(32px,3.6vw,56px)] gap-y-[22px] [--k:clamp(.85px,.075vw,1.08px)] max-[701px]:grid max-[701px]:grid-cols-[auto_auto] max-[701px]:gap-x-9 max-[701px]:gap-y-[22px] max-[701px]:[--k:.8px]"
        >
          {companies.map(({ id }) => (
            <li key={id} className="opacity-0">
              <CompanyLogo company={id} />
            </li>
          ))}
        </ul>
      </div>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}

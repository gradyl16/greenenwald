export const INTRO_SCRIPT = `{
  const root = document.documentElement;
  const skip =
    location.hash ||
    sessionStorage.getItem("intro") ||
    innerHeight < 600 ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  const settle = () => {
    const hero = document.querySelector(".hero");
    if (!hero) return root.classList.remove("intro", "intro-out");

    const timing = { duration: 900, easing: "cubic-bezier(0.65, 0, 0.35, 1)" };
    const all = (selector) => [...document.querySelectorAll(selector)];
    const snapshot = (el) => {
      const { opacity, filter } = getComputedStyle(el);
      return { el, opacity, filter, rect: el.getBoundingClientRect() };
    };
    const shift = (from, to) =>
      \`translate(\${from.left - to.left}px, \${from.top - to.top}px) scale(\${from.width / to.width})\`;

    const visible = (el) => el?.getClientRects().length > 0;

    const items = all(".hero-portrait, .hero-text > .hero-item").map(snapshot);
    const page = all("main > :not(.hero), footer").map(snapshot);
    const photo = document.querySelector(".hero-portrait img");
    const target = document.querySelector(".about-portrait img");
    const start = photo && {
      ...snapshot(photo.closest(".hero-portrait")),
      rect: photo.getBoundingClientRect(),
    };
    root.classList.remove("intro");

    items.filter(({ el }) => visible(el)).forEach(({ el, opacity, filter, rect }) =>
      el.animate(
        [
          {
            opacity,
            filter,
            transform: shift(rect, el.getBoundingClientRect()),
            transformOrigin: "0 0",
          },
          { transformOrigin: "0 0" },
        ],
        timing,
      ),
    );

    let flying;
    if (photo && visible(target)) {
      const end = target.getBoundingClientRect();
      flying = photo.cloneNode();
      flying.alt = "";
      flying.decoding = "sync";
      Object.assign(flying.style, {
        position: "fixed",
        zIndex: 60,
        left: end.left + "px",
        top: end.top + "px",
        transformOrigin: "0 0",
      });
      document.body.append(flying);
      flying.animate(
        [
          {
            opacity: start.opacity,
            filter: start.filter,
            transform: shift(start.rect, end),
          },
          {},
        ],
        timing,
      );
    }

    page.forEach(({ el, filter, rect }) =>
      el.animate(
        [
          {
            filter,
            transform: \`translateY(\${rect.top - el.getBoundingClientRect().top}px)\`,
          },
          {},
        ],
        timing,
      ),
    );

    const hidden = { backgroundColor: "transparent", borderColor: "transparent" };
    hero.animate([hidden, { ...hidden, offset: 0.5 }, {}], timing).onfinish =
      () => {
        root.classList.remove("intro-out");
        flying?.remove();
      };
  };

  if (!skip) {
    root.classList.add("intro");
    const events = ["wheel", "touchmove", "click", "keydown"];
    const dismiss = (event) => {
      sessionStorage.setItem("intro", "seen");
      if (
        event.type === "click" &&
        event.target.closest?.(".hero-actions a:not([target])")
      )
        return;
      events.forEach((name) => removeEventListener(name, dismiss));
      root.classList.add("intro-out");
      setTimeout(settle, 250);
    };
    events.forEach((name) =>
      addEventListener(name, dismiss, { passive: true }),
    );
  }
}`;

export const INTRO_SCRIPT = `{
  const root = document.documentElement;
  const skip =
    location.hash ||
    sessionStorage.getItem("intro") ||
    innerHeight < 600 ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!skip) {
    root.classList.add("intro");
    const events = ["wheel", "touchmove", "click", "keydown"];
    const dismiss = () => {
      events.forEach((event) => removeEventListener(event, dismiss));
      sessionStorage.setItem("intro", "seen");
      root.classList.replace("intro", "intro-out");
      setTimeout(() => root.classList.remove("intro-out"), 1250);
    };
    events.forEach((event) =>
      addEventListener(event, dismiss, { passive: true }),
    );
  }
}`;

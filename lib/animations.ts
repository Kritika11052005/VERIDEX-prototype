import { gsap } from "gsap";

export const fadeUpStagger = (elements: any, stagger = 0.05) => {
  return gsap.fromTo(
    elements,
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, duration: 0.35, stagger, ease: "power2.out" }
  );
};

export const countUp = (element: any, endValue: number, duration = 1.2) => {
  const obj = { value: 0 };
  return gsap.to(obj, {
    value: endValue,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      if (element) element.textContent = Math.round(obj.value).toString();
    },
  });
};

export const fillBar = (element: any, targetWidth: string | number, duration = 1.0) => {
  return gsap.fromTo(
    element,
    { scaleX: 0, transformOrigin: "left" },
    { scaleX: 1, duration, ease: "power3.out" }
  );
};

export const screenTransition = (outEl: any, inEl: any) => {
  const tl = gsap.timeline();
  tl.to(outEl, { x: -40, opacity: 0, duration: 0.25, ease: "power2.inOut" })
    .fromTo(
      inEl,
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.3, ease: "power2.inOut" }
    );
  return tl;
};

export const panelGlow = (element: any, color = 'cyan') => {
  const glowValue = color === 'cyan' 
    ? '0 0 12px rgba(0, 200, 255, 0.15), inset 0 0 20px rgba(0, 200, 255, 0.04)'
    : '0 0 12px rgba(245, 166, 35, 0.15), inset 0 0 20px rgba(245, 166, 35, 0.04)';
  
  return gsap.to(element, {
    boxShadow: glowValue,
    borderColor: color === 'cyan' ? '#1a3a5c' : '#f5a623',
    duration: 0.3
  });
};

export const scanReveal = (element: any) => {
  return gsap.fromTo(
    element,
    { clipPath: "inset(0 100% 0 0)" },
    { clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "power3.inOut" }
  );
};

export const typewriter = (element: any, text: string, speed = 0.03) => {
  if (!element) return;
  element.textContent = "";
  const chars = text.split("");
  chars.forEach((char, i) => {
    gsap.delayedCall(i * speed, () => {
      element.textContent += char;
    });
  });
};

export const pulsingDot = (element: any) => {
  return gsap.to(element, {
    scale: 1.4,
    opacity: 0.4,
    duration: 0.9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
};

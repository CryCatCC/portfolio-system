import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Єдине місце, де GSAP і його плагіни реєструються. Компоненти імпортують
// gsap, ScrollTrigger і useGSAP лише звідси, а не з пакетів напряму.
gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };

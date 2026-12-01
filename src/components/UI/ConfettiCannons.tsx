"use client";
import { useEffect } from "react";
import confetti from "canvas-confetti";

interface ConfettiSideCannonsProps {
  duration?: number;        // Durée totale en ms (défaut: 3000)
  particleCount?: number;   // Nombre de particules par frame (défaut: 2)
  colors?: string[];        // Palette de couleurs personnalisée
}

export default function ConfettiSideCannons({
    duration = 4000,
    particleCount = 2,
    colors = ["#A78BFA", "#F472B6", "#FCD34D", "#22D3EE", "#4ADE80"],
}: ConfettiSideCannonsProps) {

  useEffect(() => {
    // Détection mobile pour réduire la perf
    const isMobile = window.innerWidth < 768;
    const finalParticleCount = isMobile ? 1 : particleCount;
    const finalDuration = isMobile ? Math.min(duration, 2500) : duration;
    
    const end = Date.now() + finalDuration;

    const frame = () => {
      if (Date.now() > end) return;

      // Canon gauche
      confetti({
        particleCount: finalParticleCount,
        angle: 60,
        spread: 55,
        startVelocity: isMobile ? 45 : 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
        scalar: isMobile ? 0.7 : 1,
      });

      // Canon droit
      confetti({
        particleCount: finalParticleCount,
        angle: 120,
        spread: 55,
        startVelocity: isMobile ? 45 : 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
        scalar: isMobile ? 0.7 : 1,
      });

      requestAnimationFrame(frame);
    };

    // Lancer l'animation
    frame();

    // Cleanup
    return () => {
      // Rien à cleanup, requestAnimationFrame s'arrête tout seul
    };
  }, [duration, particleCount, colors]);

  return null; // Composant invisible, juste logique
}
import { useEffect, useRef, useState } from 'react';
import { FIRST_FISH_MAX_HP, SECOND_FISH_MAX_HP } from './howToFightContent.js';

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function followCameraTo(ref) {
  window.requestAnimationFrame(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

const BLUE_FISH_AUTO_DIE_DELAY_MS = 20000;

export default function useFishBattle({ isDnsDiagramOpened = false } = {}) {
  const [showBubblesIntro, setShowBubblesIntro] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canFish2AutoDie, setCanFish2AutoDie] = useState(false);

  const [fish1Hits, setFish1Hits] = useState(0);
  const [fish1HitFlash, setFish1HitFlash] = useState(false);
  const [fish1PopupKey, setFish1PopupKey] = useState(0);
  const [fish1Phase, setFish1Phase] = useState('alive');
  const [showOrgFromBlast, setShowOrgFromBlast] = useState(false);

  const [fish2Hits, setFish2Hits] = useState(0);
  const [fish2HitFlash, setFish2HitFlash] = useState(false);
  const [fish2PopupKey, setFish2PopupKey] = useState(0);
  const [fish2Phase, setFish2Phase] = useState('alive');
  const [showEmployeeFromBlast, setShowEmployeeFromBlast] = useState(false);

  const orgSectionRef = useRef(null);
  const employeeSectionRef = useRef(null);

  const [fish1Pos, setFish1Pos] = useState({ x: 20, y: 36, facing: 1 });
  const [fish2Pos, setFish2Pos] = useState({ x: 78, y: 60, facing: -1 });

  const hasSlightlyScrolled = scrollY > 30;
  const isFightZone = scrollProgress >= 0.28;
  const isFish2Fleeing = fish1Phase !== 'alive' && fish2Phase === 'alive';

  // Wait 20 seconds after the DNS, DMARC, DKIM & SPF picture is opened before the blue fish can auto-die
  useEffect(() => {
    if (!isDnsDiagramOpened) return undefined;
    const timer = window.setTimeout(() => {
      setCanFish2AutoDie(true);
    }, BLUE_FISH_AUTO_DIE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [isDnsDiagramOpened]);

  // Entry drowning bubbles only
  useEffect(() => {
    const timer = window.setTimeout(() => setShowBubblesIntro(false), 2800);
    return () => window.clearTimeout(timer);
  }, []);

  // Track scroll position & progress
  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY || document.documentElement.scrollTop;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      setScrollY(currentY);
      setScrollProgress(Math.min(Math.max(currentY / docHeight, 0), 1));
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Random swimming on slight scroll; aggressive charging in fight zone; fleeing for Fish 2
  useEffect(() => {
    if (!hasSlightlyScrolled) return undefined;

    function updateSwimPositions() {
      const fightY = randomBetween(42, 56);

      if (fish1Phase === 'alive') {
        if (!isFightZone) {
          setFish1Pos((prev) => {
            const nextX = randomBetween(12, 82);
            const nextY = randomBetween(22, 76);
            return { x: nextX, y: nextY, facing: nextX >= prev.x ? 1 : -1 };
          });
        } else {
          setFish1Pos({
            x: randomBetween(40, 46),
            y: fightY + randomBetween(-3, 3),
            facing: 1,
          });
        }
      }

      if (fish2Phase === 'alive') {
        if (isFish2Fleeing) {
          setFish2Pos((prev) => {
            const nextX = randomBetween(12, 88);
            const nextY = randomBetween(20, 80);
            return { x: nextX, y: nextY, facing: nextX >= prev.x ? 1 : -1 };
          });
        } else if (!isFightZone) {
          setFish2Pos((prev) => {
            const nextX = randomBetween(16, 86);
            const nextY = randomBetween(24, 78);
            return { x: nextX, y: nextY, facing: nextX >= prev.x ? 1 : -1 };
          });
        } else {
          setFish2Pos({
            x: randomBetween(54, 60),
            y: fightY + randomBetween(-3, 3),
            facing: -1,
          });
        }
      }
    }

    updateSwimPositions();
    const intervalMs = isFish2Fleeing ? 1150 : isFightZone ? 650 : 1850;
    const interval = window.setInterval(updateSwimPositions, intervalMs);
    return () => window.clearInterval(interval);
  }, [hasSlightlyScrolled, isFightZone, isFish2Fleeing, fish1Phase, fish2Phase]);

  function damageFish1(amount = 1) {
    setFish1Hits((prev) => Math.min(prev + amount, FIRST_FISH_MAX_HP));
    setFish1PopupKey((prev) => prev + 1);
    setFish1HitFlash(true);
    window.setTimeout(() => setFish1HitFlash(false), 300);
  }

  function damageFish2(amount = 1) {
    setFish2Hits((prev) => Math.min(prev + amount, SECOND_FISH_MAX_HP));
    setFish2PopupKey((prev) => prev + 1);
    setFish2HitFlash(true);
    window.setTimeout(() => setFish2HitFlash(false), 300);
  }

  // Transition to dying when HP hits 0 (whether from auto-fight or user clicks)
  useEffect(() => {
    if (fish1Phase === 'alive' && fish1Hits >= FIRST_FISH_MAX_HP) {
      setFish1Phase('dying');
    }
  }, [fish1Hits, fish1Phase]);

  useEffect(() => {
    if (fish2Phase === 'alive' && fish2Hits >= SECOND_FISH_MAX_HP) {
      setFish2Phase('dying');
    }
  }, [fish2Hits, fish2Phase]);

  // Fish 1 foreground death blast & camera-follow text drop
  useEffect(() => {
    if (fish1Phase !== 'dying') return undefined;
    const revealTimer = window.setTimeout(() => {
      setShowOrgFromBlast(true);
      followCameraTo(orgSectionRef);
    }, 560);
    const deadTimer = window.setTimeout(() => setFish1Phase('dead'), 1100);
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(deadTimer);
    };
  }, [fish1Phase]);

  // Fish 2 foreground death blast & camera-follow text drop
  useEffect(() => {
    if (fish2Phase !== 'dying') return undefined;
    const revealTimer = window.setTimeout(() => {
      setShowEmployeeFromBlast(true);
      followCameraTo(employeeSectionRef);
    }, 560);
    const deadTimer = window.setTimeout(() => setFish2Phase('dead'), 1100);
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(deadTimer);
    };
  }, [fish2Phase]);

  // Auto-fight: while fighting, both fishes lose HP on their own; blue fish keeps swimming until 20s after DNS diagram opens
  useEffect(() => {
    if (!hasSlightlyScrolled) return undefined;

    if (isFightZone && fish1Phase === 'alive' && fish2Phase === 'alive') {
      let tick = 0;
      const fightInterval = window.setInterval(() => {
        tick += 1;
        if (tick % 3 === 0) {
          // Keep blue fish alive with at least 1 HP during auto-fight until the 20s post-DNS timer expires
          setFish2Hits((prev) => Math.min(prev + 1, SECOND_FISH_MAX_HP - 1));
          setFish2PopupKey((prev) => prev + 1);
          setFish2HitFlash(true);
          window.setTimeout(() => setFish2HitFlash(false), 300);
        } else {
          damageFish1(1);
        }
      }, 1200);
      return () => window.clearInterval(fightInterval);
    }

    if (isFish2Fleeing && canFish2AutoDie) {
      const fleeInterval = window.setInterval(() => damageFish2(1), 1400);
      return () => window.clearInterval(fleeInterval);
    }

    return undefined;
  }, [hasSlightlyScrolled, isFightZone, isFish2Fleeing, canFish2AutoDie, fish1Phase, fish2Phase]);

  function handleFish1Click() {
    if (fish1Phase === 'alive') damageFish1(1);
  }

  function handleFish2Click() {
    if (fish2Phase === 'alive') damageFish2(isFish2Fleeing ? 2 : 1);
  }

  return {
    showBubblesIntro,
    hasSlightlyScrolled,
    scrollProgress,
    isBothFighting: isFightZone && fish1Phase === 'alive' && fish2Phase === 'alive',
    isFish2Fleeing,
    fish1: {
      phase: fish1Phase,
      position: fish1Pos,
      hits: fish1Hits,
      maxHp: FIRST_FISH_MAX_HP,
      hitFlash: fish1HitFlash,
      popupKey: fish1PopupKey,
      onAttack: handleFish1Click,
    },
    fish2: {
      phase: fish2Phase,
      position: fish2Pos,
      hits: fish2Hits,
      maxHp: SECOND_FISH_MAX_HP,
      hitFlash: fish2HitFlash,
      popupKey: fish2PopupKey,
      onAttack: handleFish2Click,
    },
    showOrgFromBlast,
    showEmployeeFromBlast,
    orgSectionRef,
    employeeSectionRef,
  };
}

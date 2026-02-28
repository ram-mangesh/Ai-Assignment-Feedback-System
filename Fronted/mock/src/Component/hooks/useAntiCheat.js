import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const MAX_WARNINGS = 3;
const COOLDOWN_MS = 3000;

const useAntiCheat = ({ onViolation }) => {
  const { t } = useTranslation();

  const initialWidth = useRef(window.innerWidth);
  const lastViolationTime = useRef(0);
  const violationCount = useRef(0);
  const locked = useRef(false);

  useEffect(() => {
    const triggerViolation = () => {
      // 🔒 stop completely after max warnings
      if (locked.current) return;

      const now = Date.now();

      // ⏱ cooldown to avoid spam
      if (now - lastViolationTime.current < COOLDOWN_MS) return;

      lastViolationTime.current = now;
      violationCount.current += 1;

      onViolation(t("antiCheat.tabSwitch"));

      // 🔐 lock after max warnings
      if (violationCount.current >= MAX_WARNINGS) {
        locked.current = true;
      }
    };

    // 1️⃣ Tab hidden
    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerViolation();
      }
    };

    // 2️⃣ Window blur (Alt+Tab)
    const handleBlur = () => {
      triggerViolation();
    };

    // 3️⃣ Resize (Edge Copilot / split)
    const handleResize = () => {
      const diff = initialWidth.current - window.innerWidth;
      if (diff > 250) {
        triggerViolation();
      }
    };

    // 4️⃣ Focus polling (rate-limited)
    const focusInterval = setInterval(() => {
      if (!document.hasFocus()) {
        triggerViolation();
      }
    }, 1000);

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("resize", handleResize);
      clearInterval(focusInterval);
    };
  }, [onViolation, t]);
};

export default useAntiCheat;
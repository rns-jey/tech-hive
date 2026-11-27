"use client";

import { cn } from "cn";
import { TimerIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ExamTimerProps = {
  minutes: number;
  onExpire?: () => void;
  className?: string;
};

export function formatDuration(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const mm = hours > 0 ? String(minutes).padStart(2, "0") : String(minutes);
  const ss = String(seconds).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export default function ExamTimer({ minutes, onExpire, className }: ExamTimerProps) {
  const total = minutes * 60;
  const [remaining, setRemaining] = useState(total);

  // Keep the latest callback without restarting the interval when it changes.
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    const endsAt = Date.now() + total * 1000;

    const id = setInterval(() => {
      // Derive from the clock rather than counting ticks, so it stays accurate
      // when the tab is in the background and intervals get throttled.
      const left = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        clearInterval(id);
        onExpireRef.current?.();
      }
    }, 1000);

    return () => clearInterval(id);
  }, [total]);

  const lowTime = remaining <= 5 * 60;

  return (
    <div
      role="timer"
      aria-label={`Time remaining ${formatDuration(remaining)}`}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm tabular-nums text-muted-foreground border py-1 px-2 rounded-md",
        lowTime && "text-destructive",
        className,
      )}
    >
      <TimerIcon className="size-4" />
      {formatDuration(remaining)}
    </div>
  );
}

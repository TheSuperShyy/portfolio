import { useEffect, useState } from "react";
import { Wifi } from "lucide-react";

/** The slice of the Battery Status API we use. Not in lib.dom, and absent in
 *  Firefox and Safari — hence the feature check in useBatteryLevel. */
type BatteryLike = {
  level: number;
  addEventListener: (type: "levelchange", listener: () => void) => void;
  removeEventListener: (type: "levelchange", listener: () => void) => void;
};

/** Real wall-clock time, re-rendering exactly on each minute boundary rather
 *  than every 60s from mount — otherwise the display can lag by up to a minute. */
function useClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      timer = window.setTimeout(() => {
        setNow(new Date());
        tick();
      }, 60_000 - (Date.now() % 60_000));
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return now;
}

/** Real battery level where the browser exposes it, else the PSP-screenshot 79%. */
function useBatteryLevel() {
  const [level, setLevel] = useState(79);

  useEffect(() => {
    const getBattery = (
      navigator as Navigator & { getBattery?: () => Promise<BatteryLike> }
    ).getBattery;
    if (!getBattery) return;

    let battery: BatteryLike | null = null;
    const update = () => {
      if (battery) setLevel(Math.round(battery.level * 100));
    };

    getBattery
      .call(navigator)
      .then((b) => {
        battery = b;
        update();
        b.addEventListener("levelchange", update);
      })
      .catch(() => {
        /* Permissions-Policy can block this; the 79% fallback stands. */
      });

    return () => battery?.removeEventListener("levelchange", update);
  }, []);

  return level;
}

export function StatusBar() {
  const now = useClock();
  const level = useBatteryLevel();

  const hours24 = now.getHours();
  const hours = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const meridiem = hours24 < 12 ? "AM" : "PM";

  return (
    <div className="flex items-center justify-end gap-3 px-4 pt-3 text-white/85 sm:px-6 sm:pt-4">
      <p className="font-display text-xl font-medium tabular-nums leading-none sm:text-2xl">
        {hours}:{minutes}
        <span className="ml-1 align-top text-[0.6rem] font-semibold tracking-wide">
          {meridiem}
        </span>
      </p>

      <Wifi className="size-4 text-white/55" strokeWidth={2} aria-hidden />

      <p className="text-xs font-medium tabular-nums text-white/70">
        {level}
        <span className="text-[0.6rem] text-white/45">%</span>
      </p>

      {/* Battery glyph: shell + proportional fill + terminal nub. */}
      <div className="flex items-center gap-0.5" aria-hidden>
        <div className="relative h-3.5 w-7 rounded-[3px] border border-white/55 p-[2px]">
          <div
            className="h-full rounded-[1px] bg-white/80"
            style={{ width: `${Math.max(4, level)}%` }}
          />
        </div>
        <div className="h-1.5 w-[2px] rounded-r-sm bg-white/55" />
      </div>
    </div>
  );
}

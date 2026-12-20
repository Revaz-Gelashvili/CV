import { describe, expect, it } from "vitest";
import { capForBattery, classifyDevice, refineTier, type DeviceSignals } from "./performance";

const base: DeviceSignals = { reducedMotion: false, mobile: false };

describe("classifyDevice", () => {
  it("treats strong desktops as high", () => {
    expect(classifyDevice({ ...base, cores: 12, memory: 16 })).toBe("high");
  });

  it("treats phones as medium until the frame-rate probe says otherwise", () => {
    // iPhone: Safari exposes cores but not memory.
    expect(classifyDevice({ ...base, cores: 6, mobile: true })).toBe("medium");
    expect(classifyDevice({ ...base, cores: 4, memory: 3, mobile: true })).toBe("medium");
  });

  it("keeps strong phones at medium: the hero probe can't see heavier sections", () => {
    // Android flagship / mid-range: 8 cores, Chrome caps deviceMemory at 8.
    expect(classifyDevice({ ...base, cores: 8, memory: 8, mobile: true })).toBe("medium");
  });

  it("treats weak devices as low", () => {
    expect(classifyDevice({ ...base, cores: 2, memory: 2 })).toBe("low");
  });

  it("defaults to medium when the browser hides hardware hints", () => {
    expect(classifyDevice(base)).toBe("medium");
  });

  it("respects reduced motion and data saver regardless of hardware", () => {
    expect(classifyDevice({ ...base, cores: 16, memory: 32, reducedMotion: true })).toBe("low");
    expect(classifyDevice({ ...base, cores: 16, memory: 32, saveData: true })).toBe("low");
    expect(classifyDevice({ ...base, cores: 16, memory: 32, effectiveType: "2g" })).toBe("low");
  });
});

describe("refineTier", () => {
  const frames = (ms: number, n = 60) => Array.from({ length: n }, () => ms);

  it("keeps the tier on a smooth 60 fps device", () => {
    expect(refineTier("high", frames(16.7))).toBe("high");
  });

  it("promotes medium to high when frames are consistently fast", () => {
    expect(refineTier("medium", frames(16.7))).toBe("high");
  });

  it("never promotes when high is not allowed (phones)", () => {
    expect(refineTier("medium", frames(8.3), false)).toBe("medium");
  });

  it("steps down one tier at ~45 fps", () => {
    expect(refineTier("high", frames(22))).toBe("medium");
    expect(refineTier("medium", frames(22))).toBe("low");
  });

  it("drops straight to low below ~35 fps", () => {
    expect(refineTier("high", frames(33))).toBe("low");
  });

  it("steps down on heavy jank even if the median is fine", () => {
    const janky = [...frames(16.7, 50), ...frames(60, 10)];
    expect(refineTier("high", janky)).toBe("medium");
  });

  it("ignores too few samples", () => {
    expect(refineTier("high", frames(50, 5))).toBe("high");
    // A device managing only ~10 fps yields few samples but is still judged.
    expect(refineTier("high", frames(100, 15))).toBe("low");
  });
});

describe("capForBattery", () => {
  it("caps high at medium on low battery when not charging", () => {
    expect(capForBattery("high", 0.1, false)).toBe("medium");
    expect(capForBattery("high", 0.1, true)).toBe("high");
    expect(capForBattery("high", 0.5, false)).toBe("high");
    expect(capForBattery("low", 0.1, false)).toBe("low");
  });
});

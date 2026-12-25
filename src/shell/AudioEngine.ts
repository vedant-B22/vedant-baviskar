import type { WorldId } from "@/data/worlds";

interface LayerConfig {
  baseFreq: number;
  harmonicFreq: number;
  type: OscillatorType;
  filterFreq: number;
}

const WORLD_AUDIO: Record<WorldId, LayerConfig> = {
  singularity: { baseFreq: 55, harmonicFreq: 110.5, type: "sine", filterFreq: 260 },
  atelier: { baseFreq: 98, harmonicFreq: 147, type: "triangle", filterFreq: 420 },
  shipyard: { baseFreq: 73.4, harmonicFreq: 110, type: "sawtooth", filterFreq: 220 },
  colosseum: { baseFreq: 82.4, harmonicFreq: 164.8, type: "sawtooth", filterFreq: 520 },
  "golden-hour": { baseFreq: 196, harmonicFreq: 293.66, type: "sine", filterFreq: 680 },
  assembly: { baseFreq: 130.8, harmonicFreq: 196, type: "triangle", filterFreq: 480 },
  archive: { baseFreq: 110, harmonicFreq: 165, type: "sine", filterFreq: 360 },
  signal: { baseFreq: 65.4, harmonicFreq: 130.8, type: "sine", filterFreq: 300 },
};

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private enabled = false;
  private currentWorld: WorldId = "singularity";

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.enabled;
  }

  public enable(): void {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.value = 300;

      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();

      const g1 = this.ctx.createGain();
      const g2 = this.ctx.createGain();
      g1.gain.value = 0.55;
      g2.gain.value = 0.25;

      this.osc1.connect(g1);
      this.osc2.connect(g2);
      g1.connect(this.filter);
      g2.connect(this.filter);
      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.osc1.start();
      this.osc2.start();
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    this.enabled = true;
    this.applyWorld(this.currentWorld);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.055, this.ctx.currentTime, 0.4);
    }
  }

  public disable(): void {
    this.enabled = false;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
    }
  }

  public setWorld(world: WorldId): void {
    this.currentWorld = world;
    if (this.enabled) {
      this.applyWorld(world);
    }
  }

  private applyWorld(world: WorldId): void {
    if (!this.ctx || !this.osc1 || !this.osc2 || !this.filter) return;
    const cfg = WORLD_AUDIO[world];
    const now = this.ctx.currentTime;
    this.osc1.type = cfg.type;
    this.osc2.type = "sine";
    this.osc1.frequency.setTargetAtTime(cfg.baseFreq, now, 0.6);
    this.osc2.frequency.setTargetAtTime(cfg.harmonicFreq, now, 0.6);
    this.filter.frequency.setTargetAtTime(cfg.filterFreq, now, 0.6);
  }
}

export const audioEngine = new AmbientAudioEngine();

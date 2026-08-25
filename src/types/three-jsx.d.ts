declare module "lucide-react" {
  import { ComponentType, SVGAttributes } from "react";

  interface IconProps extends SVGAttributes<SVGElement> {
    size?: number | string;
    color?: string;
    strokeWidth?: number | string;
    className?: string;
  }

  type Icon = ComponentType<IconProps>;

  export const Activity: Icon;
  export const AlertTriangle: Icon;
  export const ArrowRight: Icon;
  export const ArrowUpRight: Icon;
  export const Award: Icon;
  export const BarChart3: Icon;
  export const Bot: Icon;
  export const CheckCircle: Icon;
  export const CheckCircle2: Icon;
  export const Clock: Icon;
  export const Code: Icon;
  export const Code2: Icon;
  export const Cpu: Icon;
  export const Database: Icon;
  export const ExternalLink: Icon;
  export const FileCode: Icon;
  export const Github: Icon;
  export const Heart: Icon;
  export const Layout: Icon;
  export const LayoutTemplate: Icon;
  export const Layers: Icon;
  export const Linkedin: Icon;
  export const Mail: Icon;
  export const Menu: Icon;
  export const MessageSquare: Icon;
  export const Mic: Icon;
  export const Palette: Icon;
  export const Play: Icon;
  export const Rocket: Icon;
  export const Send: Icon;
  export const Server: Icon;
  export const Shield: Icon;
  export const ShieldAlert: Icon;
  export const ShieldCheck: Icon;
  export const ShoppingBag: Icon;
  export const Sparkles: Icon;
  export const Terminal: Icon;
  export const UserCheck: Icon;
  export const Workflow: Icon;
  export const X: Icon;
}

declare module "canvas-confetti" {
  interface Options {
    particleCount?: number;
    spread?: number;
    origin?: { x?: number; y?: number };
    colors?: string[];
  }
  function confetti(options?: Options): Promise<null>;
  export = confetti;
}

declare module "lenis" {
  interface LenisOptions {
    duration?: number;
    easing?: (t: number) => number;
    smoothWheel?: boolean;
    wheelMultiplier?: number;
    touchMultiplier?: number;
  }

  class Lenis {
    constructor(options?: LenisOptions);
    raf(time: number): void;
    destroy(): void;
  }

  export default Lenis;
}

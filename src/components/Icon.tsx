import {
  Nfc, QrCode, Star, Palette, Store, Link2, ShieldCheck, BarChart3, Wallet, CreditCard, Target, FileText,
  Sparkles, Camera, Users, Building2, Clock, Bell, Tv, Smartphone, ListOrdered, Workflow, Code2, Plug, Bot,
  LayoutDashboard, Truck, Mic, Repeat, Lock, type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/config/products";

const map: Record<IconName, LucideIcon> = {
  nfc: Nfc, qr: QrCode, star: Star, palette: Palette, store: Store, link: Link2, shield: ShieldCheck,
  chart: BarChart3, wallet: Wallet, card: CreditCard, target: Target, file: FileText, sparkles: Sparkles,
  camera: Camera, users: Users, building: Building2, clock: Clock, bell: Bell, tv: Tv, smartphone: Smartphone,
  list: ListOrdered, workflow: Workflow, code: Code2, plug: Plug, bot: Bot, layout: LayoutDashboard,
  truck: Truck, mic: Mic, repeat: Repeat, lock: Lock,
};

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const C = map[name];
  return <C className={className} aria-hidden strokeWidth={1.75} />;
}

export function IconTile({ name }: { name: IconName }) {
  return (
    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-lime/25 bg-lime/[0.07] text-lime">
      <Icon name={name} />
    </span>
  );
}

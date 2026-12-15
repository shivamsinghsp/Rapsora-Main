import {
  Shapes,
  LayoutGrid,
  MousePointerClick,
  Frame,
  Play,
  Code2,
  Smartphone,
  Laptop,
  Component,
  Cpu,
  GitBranch,
  ShoppingCart,
  Terminal,
  Cloud,
  Database,
  UserCheck,
  Search,
  FileText,
  Megaphone,
  Mail,
  Settings2,
  ShieldCheck,
  LineChart,
  MessagesSquare,
} from 'lucide-react';
import type { ServiceIconName } from '@/data/services-overview';

const ICON_REGISTRY: Record<
  ServiceIconName,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Shapes,
  LayoutGrid,
  MousePointerClick,
  Frame,
  Play,
  Code2,
  Smartphone,
  Laptop,
  Component,
  Cpu,
  GitBranch,
  ShoppingCart,
  Terminal,
  Cloud,
  Database,
  UserCheck,
  Search,
  FileText,
  Megaphone,
  Mail,
  Settings2,
  ShieldCheck,
  LineChart,
  MessagesSquare,
};

export function ServiceIcon({
  name,
  className = 'h-[18px] w-[18px]',
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = ICON_REGISTRY[name] ?? LayoutGrid;
  return <Icon className={className} strokeWidth={1.65} aria-hidden="true" />;
}

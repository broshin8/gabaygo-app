import {
  BadgeCheck,
  Building2,
  Car,
  FileText,
  HeartPulse,
  Home,
  Plane,
  ReceiptText,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Vote,
} from 'lucide-react';
import { ProcedureIconKey } from '../types/gabaygo';

interface ProcedureIconProps {
  icon: ProcedureIconKey;
  className?: string;
}

export function ProcedureIcon({ icon, className = 'w-5 h-5' }: ProcedureIconProps) {
  switch (icon) {
    case 'badge':
      return <BadgeCheck className={className} aria-hidden="true" />;
    case 'directions_car':
      return <Car className={className} aria-hidden="true" />;
    case 'autorenew':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'verified_user':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'flight_takeoff':
      return <Plane className={className} aria-hidden="true" />;
    case 'local_police':
      return <ShieldAlert className={className} aria-hidden="true" />;
    case 'description':
      return <FileText className={className} aria-hidden="true" />;
    case 'how_to_vote':
      return <Vote className={className} aria-hidden="true" />;
    case 'health_and_safety':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'account_balance':
      return <Building2 className={className} aria-hidden="true" />;
    case 'receipt_long':
      return <ReceiptText className={className} aria-hidden="true" />;
    case 'home_work':
      return <Home className={className} aria-hidden="true" />;
  }
}

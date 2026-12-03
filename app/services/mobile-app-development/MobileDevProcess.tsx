import DevelopmentProcess from '@/app/components/DevelopmentProcess';
import { steps } from '@/app/data/services';

// Server Component — <DevelopmentProcess> is now server-rendered, so this
// thin wrapper no longer needs a client boundary.

export default function MobileDevProcess() {
  return <DevelopmentProcess steps={steps} />;
}

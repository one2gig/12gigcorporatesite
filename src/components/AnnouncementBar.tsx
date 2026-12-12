import { Link } from 'react-router-dom';
import { corp } from '../content/corp';
import { useTx } from './corp/blocks';

export function AnnouncementBar() {
  const tx = useTx();
  return (
    <div className="cg-campaign">
      {tx(corp.campaign.text)}{' '}
      <Link to="/app#rewards">{tx(corp.campaign.cta)}</Link>
    </div>
  );
}

import { profile } from '../data/profile';
import Icon from './Icon';

export default function SocialLinks({ showLabels = false }) {
  return profile.social.map(({ label, icon, url }) => (
    <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <Icon name={icon} />
      {showLabels && label}
    </a>
  ));
}

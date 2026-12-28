import Link from 'next/link';
import Arrow from './Arrow';

export default function SmartLink({ href, external, className = 'btn', children, arrow = true }) {
  if (external) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {children}
        {arrow && <Arrow external />}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link className={className} href={href}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

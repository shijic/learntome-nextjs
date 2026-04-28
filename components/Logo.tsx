import Link from 'next/link';
import Image from 'next/image';
import { LOGO_SRC } from '@/lib/data';

export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="logo">
      <span className="logo-mark">
        <Image
          src={LOGO_SRC}
          alt="Learntome"
          width={42}
          height={42}
          style={{ objectFit: 'contain', padding: '5px' }}
        />
      </span>
      <span>
        <span className="logo-text" style={inverted ? { color: 'var(--white)' } : undefined}>
          Learn<span style={inverted ? { color: 'var(--brand-orange)' } : undefined}>tome</span>
        </span>
        <span className="logo-tag">LEARN · TEACH · EARN</span>
      </span>
    </Link>
  );
}

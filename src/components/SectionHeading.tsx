import { Link } from 'react-router';

interface Props {
  title: string;
  id?: string;
  moreLink?: string;
  moreLabel?: string;
  as?: 'h2' | 'h3';
  grande?: boolean;
}

export default function SectionHeading({
  title,
  id,
  moreLink,
  moreLabel = 'Vedi tutti gli articoli',
  as: Tag = 'h2',
  grande = false,
}: Props) {
  return (
    <div className="capo">
      <Tag className={grande ? 'capo-tit capo-tit-l' : 'capo-tit'} id={id}>
        {title}
      </Tag>
      {moreLink && (
        <Link to={moreLink} className="collega">
          {moreLabel}
        </Link>
      )}
    </div>
  );
}

import { Link } from 'react-router';

interface Props {
  title: string;
  id?: string;
  moreLink?: string;
  moreLabel?: string;
  as?: 'h2' | 'h3';
}

export default function SectionHeading({
  title,
  id,
  moreLink,
  moreLabel = 'Vedi tutti gli articoli',
  as: Tag = 'h2',
}: Props) {
  return (
    <div className="capo">
      <Tag className="capo-tit" id={id}>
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

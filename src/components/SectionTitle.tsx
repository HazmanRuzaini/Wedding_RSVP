import { Fragment } from 'react';

export default function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="display-heading">
      {children.split('\n').map((line, index) => (
        <Fragment key={index}>{index > 0 && ' '}<span>{line}</span></Fragment>
      ))}
    </h2>
  );
}

import type { GroupProps } from '@/sections/Technologies/types';

export const Group = ({ group }: GroupProps) => (
  <div className="ln grp">
    <h3>{group.title}</h3>
    <ul className="chips">
      {group.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

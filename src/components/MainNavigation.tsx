import React from 'react';
import { NavItem } from '../types';

interface Props {
  items: NavItem[];
}

const MainNavigation: React.FC<Props> = ({ items }: Props) => {
  return (
    <nav aria-label="Site navigation">
      <ul>
        {items.map((item: NavItem) => (
          <li key={item.path}>
            <a href={item.path}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MainNavigation;

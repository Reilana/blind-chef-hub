import React from 'react';
import { NavItem } from '../types';
import styles from './MainNavigation.module.css';

interface Props {
  links: NavItem[];
}

const MainNavigation: React.FC<Props> = ({ links }) => {
  return (
    <nav aria-label="Main Menu" className={styles.nav}>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.path}>
            <a href={link.path} className={styles.link}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MainNavigation;

import type { ReactNode } from 'react';
import css from './PageTitle.module.css';

type PageTitleProps = { children: ReactNode };

export default function PageTitle({ children }: PageTitleProps) {
  return <h1 className={css.title}>{children}</h1>;
}

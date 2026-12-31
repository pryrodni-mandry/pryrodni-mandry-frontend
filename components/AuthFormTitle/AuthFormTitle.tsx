import PageTitle from '@/components/PageTitle/PageTitle';
import css from './AuthFormHeader.module.css';

type AuthFormHeaderProps = {
  title: string;
  subtitle: string;
};

export default function AuthFormTitle({
  title,
  subtitle,
}: AuthFormHeaderProps) {
  return (
    <div className={css.header}>
      <PageTitle>{title}</PageTitle>
      <p className={css.subtitle}>{subtitle}</p>
    </div>
  );
}

import css from './Copyright.module.css';

export default function Copyright() {
  const year = new Date().getFullYear();

  return <p className={css.copyright}>&copy; {year} Природні Мандри</p>;
}

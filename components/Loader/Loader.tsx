import css from './Loader.module.css';

type LoaderProps = {
  fullScreen?: boolean;
};

export default function Loader({ fullScreen = false }: LoaderProps) {
  return (
    <div
      className={fullScreen ? `${css.wrapper} ${css.fullScreen}` : css.wrapper}
      role="status"
      aria-label="Завантаження"
    >
      <span className={css.spinner} />
    </div>
  );
}

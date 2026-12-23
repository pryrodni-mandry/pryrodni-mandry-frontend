export type IconName =
  | 'arrow-back'
  | 'arrow-down'
  | 'arrow-forward'
  | 'arrow-up'
  | 'bookmark'
  | 'chevron-left'
  | 'chevron-right'
  | 'close'
  | 'eco'
  | 'edit'
  | 'facebook'
  | 'instagram'
  | 'logout'
  | 'menu'
  | 'x'
  | 'youtube';

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

export default function Icon({ name, size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <use href={`/sprite.svg#icon-${name}`} />
    </svg>
  );
}

interface AvatarProps {
  name: string;
  bg?: string;
  fg?: string;
  size?: number;
  className?: string;
}

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');

const Avatar = ({
  name,
  bg = '#f97316',
  fg = '#ffffff',
  size = 40,
  className,
}: AvatarProps) => {
  return (
    <span
      role="img"
      aria-label={`${name} avatar`}
      className={`inline-flex items-center justify-center rounded-full font-semibold flex-shrink-0 select-none ${className ?? ''}`}
      style={{
        width: size,
        height: size,
        backgroundColor: bg,
        color: fg,
        fontSize: size * 0.4,
        lineHeight: 1,
      }}
    >
      {initials(name)}
    </span>
  );
};

export default Avatar;

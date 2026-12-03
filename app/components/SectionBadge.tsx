interface SectionBadgeProps {
  title: string;
  className?: string;
}

const SectionBadge = ({ title, className = '' }: SectionBadgeProps) => {
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 dark:bg-white/[0.03] ${className}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fb923c"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
        <path d="M12 12l9-5M12 12v10M12 12L3 7" />
      </svg>
      <span className="text-primary-700 dark:text-primary-300 font-semibold text-sm uppercase tracking-wider">
        {title}
      </span>
    </div>
  );
};

export default SectionBadge;

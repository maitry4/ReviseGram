const Svg = ({ children, size = 22, fill = "none", ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{children}</svg>
);
export const IconBack = () => <Svg><path d="M15 6l-6 6 6 6" /></Svg>;
export const IconArrow = ({ size }) => <Svg size={size}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const IconBookmark = ({ filled = false, size }) => <Svg size={size} fill={filled ? "currentColor" : "none"}><path d="M7 4h10v16l-5-4-5 4z" /></Svg>;
export const IconHome = () => <Svg><path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6" /></Svg>;
export const IconSearch = () => <Svg><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></Svg>;
export const IconUser = () => <Svg><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></Svg>;
export const IconBulb = () => <Svg><path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z" /></Svg>;
export const IconChevron = ({ up = false }) => <Svg style={{ transform: up ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></Svg>;

const SUBJECT_ICONS = {
  dbms: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></>,
  os: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M7 10l3 2-3 2M13 15h4" /></>,
  cn: <><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8 7.5l3 8M16 7.5l-3 8M8.5 6h7" /></>,
  oop: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
};
export const SubjectIcon = ({ slug, size = 32 }) => <Svg size={size}>{SUBJECT_ICONS[slug] || <circle cx="12" cy="12" r="8" />}</Svg>;

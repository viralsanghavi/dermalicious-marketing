// One consistent line-icon set: 24px grid, 1.5 stroke, round caps. Decorative by default (aria-hidden).
const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false };

const paths = {
  phone: <path d="M5 4h3l2 5-2 1.5a11 11 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>),
  whatsapp: (<><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8L4 20Z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.6-1.6l.8-1-1-2L9 9.5Z" /></>),
  instagram: (<><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" /></>),
  pin: (<><path d="M12 21s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10Z" /><circle cx="12" cy="11" r="2.2" /></>),
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  skin: <path d="M12 3c3.5 4 6 7 6 10.5a6 6 0 0 1-12 0C6 10 8.5 7 12 3Z" />,
  hair: <path d="M9 21c0-6 1-11 5-16m-1 16c0-5 .5-9 3-13m-9 13c0-4 .5-7 2-10" />,
  longevity: <path d="M12 12c-2-3-3.5-4-5.5-4a4 4 0 0 0 0 8c2 0 3.5-1 5.5-4Zm0 0c2 3 3.5 4 5.5 4a4 4 0 0 0 0-8c-2 0-3.5 1-5.5 4Z" />,
  performance: <path d="m12 3 8 4-8 4-8-4 8-4Zm-8 8 8 4 8-4M4 15l8 4 8-4" />,
  recovery: <path d="M12 20c-4 0-7-3-7-7 3 0 5.5 1 7 3 1.5-2 4-3 7-3 0 4-3 7-7 7Zm0-3c-2-3-2-8 0-13 2 5 2 10 0 13Z" />,
};

export default function Icon({ name, size = 24, label, ...rest }) {
  const a11y = label ? { role: 'img', 'aria-label': label, 'aria-hidden': undefined } : {};
  return (
    <svg aria-hidden={label ? undefined : 'true'} {...base} width={size} height={size} {...a11y} {...rest}>
      {paths[name]}
    </svg>
  );
}

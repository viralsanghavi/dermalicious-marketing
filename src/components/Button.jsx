import { Link } from 'react-router-dom';

export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const cls = `btn btn-${variant} ${className}`.trim();
  if (to) return <Link className={cls} to={to} {...rest}>{children}</Link>;
  if (href) return <a className={cls} href={href} {...rest}>{children}</a>;
  return <button className={cls} type="button" {...rest}>{children}</button>;
}

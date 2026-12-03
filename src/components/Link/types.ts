import { MouseEventHandler } from 'preact';

export default interface LinkProps {
  href: string; // Required - links with no `href` are not accessible
  className?: string;

  inheritStyles?: boolean;
  underline?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

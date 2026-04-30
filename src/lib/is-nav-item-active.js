
export function isNavItemActive({
  disabled,
  external,
  href,
}) {
  if (disabled || !href || external) {
    return false;
  }

  return true;
}

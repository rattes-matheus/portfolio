import { buttonClassName, type ButtonAppearance } from "./button";
import { NavigationLink, type NavigationLinkProps } from "./navigation-link";

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: NavigationLinkProps & ButtonAppearance) {
  return (
    <NavigationLink
      {...props}
      className={buttonClassName({ variant, size, className })}
    />
  );
}

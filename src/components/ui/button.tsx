import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";
import { Icon, type IconName } from "./icon";
import styles from "./button.module.scss";

type ButtonStyle = {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "px-4 py-2 text-sm whitespace-nowrap",
  md: "px-4 py-2.5 text-sm sm:px-[18px] sm:py-[11px] md:px-5 md:py-3 md:text-[15px] lg:px-6 lg:py-[13px]",
  lg: "px-5 py-3 text-[15px] sm:px-[22px] sm:py-[13px] md:px-6 md:py-3.5 md:text-base lg:px-7 lg:py-4 lg:text-[17px]",
};

function buttonClass(
  { variant = "primary", size = "lg" }: ButtonStyle,
  className?: string,
) {
  return cx(styles.button, styles[variant], sizes[size], className);
}

type ButtonProps = ButtonStyle & ComponentProps<"button">;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={buttonClass({ variant, size }, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ButtonStyle & ComponentProps<"a">;

/**
 * Link styled as a button. Other pages of the site open without a reload;
 * files to download need a regular link.
 */
export function ButtonLink({
  variant,
  size,
  className,
  href,
  ...props
}: ButtonLinkProps) {
  const linkProps = {
    className: buttonClass({ variant, size }, className),
    ...props,
  };

  return href?.startsWith("/") && !props.download ? (
    <Link href={href} {...linkProps} />
  ) : (
    <a href={href} {...linkProps} />
  );
}

type IconButtonProps = Omit<ComponentProps<"button">, "children"> & {
  icon: IconName;
  "aria-label": string;
};

export function IconButton({ icon, className, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      className={cx(styles.button, styles.secondary, styles.round, className)}
      {...props}
    >
      <Icon name={icon} size={20} strokeWidth={2.2} />
    </button>
  );
}

type ToggleButtonProps = ComponentProps<"button"> & {
  shadow?: "pink" | "accent";
};

/** Round header control that tilts on hover. */
export function ToggleButton({
  shadow = "pink",
  className,
  ...props
}: ToggleButtonProps) {
  return (
    <button
      type="button"
      className={cx(
        styles.toggle,
        styles.round,
        shadow === "accent" && styles.accentShadow,
        className,
      )}
      {...props}
    />
  );
}

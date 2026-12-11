import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/brand-logo.module.css";

type BrandLogoProps = {
  priority?: boolean;
  surface?: "light" | "dark";
  variant?: "horizontal" | "compact" | "complete";
};

/** On dark surfaces the original artwork sits on a light field, without recoloring. */
export function BrandLogo({ priority = false, surface = "light", variant = "horizontal" }: BrandLogoProps) {
  const isCompact = variant === "compact";
  const complete = variant === "complete";
  return (
    <Link href="/" className={`${styles.brand} ${surface === "dark" ? styles.dark : ""} ${isCompact ? styles.compact : ""}`} aria-label="DataLink Tech Corp, ir al inicio">
      {isCompact ? (
        <Image className={styles.symbol} src="/brand/approved-source/isotipo.png" alt="" width={256} height={209} sizes="48px" priority={priority} />
      ) : (
        <>
          <Image className={styles.wordmark} src={complete ? "/brand/approved-source/logo-completo.png" : "/brand/approved-source/logo-horizontal.png"} alt="" width={complete ? 1921 : 960} height={complete ? 395 : 197} sizes="(max-width: 359px) 148px, 190px" priority={priority} />
          <Image className={styles.mobileSymbol} src="/brand/approved-source/isotipo.png" alt="" width={256} height={209} sizes="44px" priority={priority} />
        </>
      )}
    </Link>
  );
}

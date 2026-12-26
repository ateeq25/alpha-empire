
import styles from "./Image.module.css";

function Image({
  src,
  srcSet,
  sizes,
  alt = "",
  position = "center",
  mobilePosition,
  className = "",
  loading = "lazy",
  onAnimationEnd,
}) {
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={loading}
      onAnimationEnd={onAnimationEnd}
      className={`${styles.image} ${className}`}
      style={{
        "--image-position": position,
        "--mobile-image-position": mobilePosition || position,
      }}
    />
  );
}

export default Image;

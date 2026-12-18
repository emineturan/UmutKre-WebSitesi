// Yerel görsel yoksa geçici bir görsele düşer; dosyayı public/images'a koyunca otomatik düzelir.
export default function Img({ src, alt = "", className = "", w = 600, h = 400, ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={(e) => {
        const t = e.currentTarget;
        if (t.dataset.fb) return;
        t.dataset.fb = "1";
        t.src = `https://picsum.photos/seed/${encodeURIComponent(src)}/${w}/${h}`;
      }}
      {...rest}
    />
  );
}
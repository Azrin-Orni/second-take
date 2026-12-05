type StarRatingProps = { rating?: number; size?: "small" | "large" };

export function StarRating({ rating, size = "small" }: StarRatingProps) {
  if (rating === undefined) return <span className="unrated">Unrated</span>;

  return (
    <span className={`star-rating star-rating--${size}`} role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        const amount = Math.max(0, Math.min(1, rating - index));
        return <span aria-hidden="true" className="star" key={index} style={{ "--fill": amount } as React.CSSProperties}>★</span>;
      })}
    </span>
  );
}

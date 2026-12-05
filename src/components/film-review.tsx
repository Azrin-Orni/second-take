"use client";

import { useState } from "react";
import type { FilmReview } from "@/content/film-types";
import { StarRating } from "@/components/star-rating";

export function FilmReviewPanel({ review, rating }: { review?: FilmReview; rating?: number }) {
  const [showSpoilers, setShowSpoilers] = useState(false);

  return <section className="review-panel" aria-labelledby="reviews-title">
    <h2 id="reviews-title">Reviews</h2>
    <div className="review-layout">
      <aside className="review-summary">
        {rating === undefined ? <p className="review-no-score">No scored reviews</p> : <>
          <StarRating rating={rating} size="large" />
          <p>Based on 1 scored review</p>
        </>}
      </aside>
      <div className="review-content">
        {review ? <>
          <p className="review-author">{review.author}</p>
          <h3>{review.title}</h3>
          <div className="review-scores">
            <ReviewScore label="Story" rating={review.storyRating} />
            <ReviewScore label="Performances" rating={review.performancesRating} />
            <ReviewScore label="Visuals" rating={review.visualsRating} />
          </div>
          <p className="review-body">{review.body}</p>
          {review.spoilers && <>
            {showSpoilers && <p className="review-spoilers">{review.spoilers}</p>}
            <button className="spoiler-button" type="button" aria-expanded={showSpoilers} onClick={() => setShowSpoilers((visible) => !visible)}>{showSpoilers ? "Hide spoilers" : "Show spoilers"}</button>
          </>}
        </> : <p className="review-empty">No review has been added for this film yet.</p>}
      </div>
    </div>
  </section>;
}

function ReviewScore({ label, rating }: { label: string; rating: number }) {
  return <div className="review-score"><span>{label}</span><StarRating rating={rating}/></div>;
}

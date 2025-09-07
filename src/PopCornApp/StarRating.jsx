/* eslint-disable react/prop-types */
import { useState } from "react";
import Star from "./Star";
export default function StarRating({
  maxRating = 5,
  color = "#fcc419",
  size = 38,
  message = [],
  defaultRating = 0,
  onSetRating
}) {
  const [rating, setRating] = useState(defaultRating);
  const [tempRating, setTempRating] = useState(0);
  function handleRating(rating) {
    setRating(rating);
    onSetRating(rating);
  }
  return (
    <div className="flex gap-8 items-center">
      <div className="flex items-center">
        {Array.from({ length: maxRating }, (_, i) => (
          <Star
            key={i}
            onRate={() => handleRating(i + 1)}
            full={tempRating ? tempRating >= i + 1 : rating >= i + 1}
            onHoverIn={() => setTempRating(i + 1)}
            onHoverOut={() => setTempRating(0)}
            color={color}
            size={`${size}`}
          />
        ))}
        <p style={{ color, fontSize: `${size / 1.5}px` }} className="px-5">
          {message.length === maxRating
            ? message[tempRating ? tempRating - 1 : rating - 1]
            : tempRating || rating || ""}
        </p>
      </div>
    </div>
  );
}

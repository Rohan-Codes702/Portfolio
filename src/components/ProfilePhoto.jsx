import { useState } from "react";

export default function ProfilePhoto({ src, name, className }) {
  const [errored, setErrored] = useState(false);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`profile-photo-wrap ${className || ""}`} data-depth="0.22">
      <div className="profile-photo-ring" />
      {!errored ? (
        <img
          src={src}
          alt={name}
          className="profile-photo-img"
          loading="eager"
          onError={() => setErrored(true)}
        />
      ) : (
        <div className="profile-photo-fallback" aria-label={name}>
          <span>{initials}</span>
        </div>
      )}
    </div>
  );
}

export default function GradientBar({ value, alt, url, mirrored, animate }) {
  return (
    <div
      className={`skill-row flex items-center gap-4 sm:gap-5 ${
        mirrored ? "lg:flex-row-reverse" : ""
      }`}
    >
      <img
        src={url}
        alt=""
        className="skill-icon h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-16 lg:w-16"
      />
      <div className="min-w-0 flex-1">
        <div
          className={`mb-2 flex items-baseline justify-between text-sm font-medium sm:text-base ${
            mirrored ? "lg:flex-row-reverse" : ""
          }`}
        >
          <span className="text-white">{alt}</span>
          <span className="text-neutral-400 tabular-nums">{value}%</span>
        </div>
        <div
          className="bar-container"
          role="progressbar"
          aria-label={alt}
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`bar-fill ${mirrored ? "lg:ml-auto is-mirrored" : ""}`}
            style={{ width: animate ? `${value}%` : "0%" }}
          />
        </div>
      </div>
    </div>
  );
}

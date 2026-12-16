import type { Testimonial } from "@/lib/testimonials";

type StarRatingProps = {
  rating?: number;
  className?: string;
};

function StarIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.2}
      aria-hidden
    >
      <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.77l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.5z" />
    </svg>
  );
}

export function StarRating({ rating = 5, className = "" }: StarRatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i < rating);

  return (
    <div
      className={`flex items-center gap-0.5 text-brand-gold ${className}`}
      role="img"
      aria-label={`${rating} στα 5 αστέρια`}
    >
      {stars.map((filled, i) => (
        <StarIcon key={i} filled={filled} className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
      ))}
    </div>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-md shadow-black/[0.06] sm:p-7">
      <StarRating rating={testimonial.rating} />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#555] sm:text-[15px]">
        <p className="break-words [overflow-wrap:anywhere]">
          &ldquo;{testimonial.text}&rdquo;
        </p>
      </blockquote>
      <footer className="mt-5 border-t border-neutral-100 pt-4">
        <p className="font-medium text-[#04124d]">{testimonial.author}</p>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500">
          <GoogleIcon className="h-3.5 w-3.5 shrink-0" />
          <span>Google αξιολόγηση{testimonial.date ? ` · ${testimonial.date}` : ""}</span>
        </div>
      </footer>
    </article>
  );
}

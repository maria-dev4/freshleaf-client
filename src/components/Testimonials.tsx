import { LuQuote, LuStar } from "react-icons/lu";
import Reveal from "./Reveal";

const reviews = [
  {
    name: "Nusrat Jahan",
    place: "Cumilla",
    text: "The vegetables arrived fresh and on time. Ordering from my phone saves me a trip to the bazar every week.",
  },
  {
    name: "Rahim Uddin",
    place: "Chattogram",
    text: "I love the special offers. The prices are fair and the checkout is quick and simple.",
  },
  {
    name: "Farhana Akter",
    place: "Dhaka",
    text: "Cash on delivery makes me feel safe, and the order tracking is very clear. Highly recommended.",
  },
];

export default function Testimonials() {
  return (
    <section className="page-container py-14 sm:py-20">
      <Reveal className="text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Loved by happy shoppers
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-ink/80">
          Here is what our customers say about FreshLeaf.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {reviews.map((review, index) => (
          <Reveal key={review.name} delay={index * 0.1} className="h-full">
            <figure className="glow-card flex h-full flex-col rounded-3xl bg-white p-6">
              <LuQuote size={28} className="text-primary" />
              <div
                className="mt-3 flex gap-1 text-peach"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, star) => (
                  <LuStar
                    key={star}
                    size={16}
                    style={{ fill: "currentColor" }}
                  />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink/85">
                {review.text}
              </blockquote>
              <figcaption className="mt-5 border-t border-primary/30 pt-4">
                <p className="font-semibold">{review.name}</p>
                <p className="text-xs text-ink/75">{review.place}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

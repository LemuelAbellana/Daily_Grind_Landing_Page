import { messengerLink, shop } from "@/config/shop";
import { reviews, type Review } from "@/data/reviews";
import Carousel from "@/components/site/Carousel";

// Not reviews: the shop asking for feedback. They fill the carousel up to three slides and drop off as real reviews come in.
const invites = [
  {
    title: "Your cut.\nYour words.",
    text: "This space is open for real customer feedback. Yours could be next.",
    button: "Send your feedback",
    message: "Hi Niko, here's my feedback on my cut: ",
  },
  {
    title: `Been in\n${shop.barber.name}'s chair?`,
    text: "Tell us how it went. A line or two on Messenger is plenty.",
    button: "Tell us how it went",
    message: "Hi Niko, I got a cut at Daily Grind. Here's how it went: ",
  },
].slice(0, Math.max(0, 3 - reviews.length));

/** Real customer words, the Bisaya first. Two slashes in the logo's angle stand in for the quote mark. */
function Quote({ r }: { r: Review }) {
  return (
    <figure className="grid gap-5 lg:grid-cols-[auto_1fr] lg:gap-14">
      <div
        data-wipe
        aria-hidden="true"
        className="flex gap-2 pl-1.5 lg:gap-5 lg:pl-5"
      >
        <span className="h-10 w-2.5 -skew-x-12 bg-foreground lg:h-44 lg:w-10" />
        <span className="h-10 w-2.5 -skew-x-12 bg-foreground lg:h-44 lg:w-10" />
      </div>
      <div>
        <blockquote
          lang="ceb"
          data-wipe
          className="max-w-[22ch] font-display text-[clamp(1.5rem,7.2vw,2rem)] leading-[1.05] normal-case md:text-[clamp(2rem,4.4vw,4.5rem)]"
        >
          <p>{r.quote}</p>
        </blockquote>
        <p
          data-wipe
          className="mt-4 max-w-xl text-base text-muted-foreground md:mt-6 md:text-xl"
        >
          {r.english}
        </p>
        <figcaption
          data-wipe
          className="mt-4 font-display text-2xl md:mt-6 md:text-3xl"
        >
          {r.name}
        </figcaption>
      </div>
    </figure>
  );
}

/** The shop's own voice: no slashes and no name, so nobody takes it for a review. */
function Invite({ invite }: { invite: (typeof invites)[number] }) {
  return (
    <div>
      <h3
        data-wipe
        className="text-[clamp(1.5rem,8.2vw,3rem)] whitespace-pre-line lg:text-[clamp(3rem,6vw,6rem)]"
      >
        {invite.title}
      </h3>
      <p data-wipe className="mt-4 max-w-md text-base md:mt-6 md:text-xl">
        {invite.text}
      </p>
      <a
        href={messengerLink(invite.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary mt-6 max-sm:w-full max-sm:px-4 md:mt-8"
      >
        {invite.button}
      </a>
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      data-sc-act="reviews"
      aria-labelledby="reviews-title"
      className="border-t border-border py-14 md:py-28"
    >
      <div className="wrap">
        <h2
          id="reviews-title"
          lang="ceb"
          data-wipe
          className="text-center text-4xl md:text-6xl"
        >
          {shop.bisaya.regulars}
        </h2>
        <div className="mt-8 md:mt-16">
          <Carousel label="Customer feedback">
            {reviews.map((r) => (
              <Quote key={r.name} r={r} />
            ))}
            {invites.map((invite) => (
              <Invite key={invite.title} invite={invite} />
            ))}
          </Carousel>
        </div>
        {/* The invites carry this link; once real reviews replace them it comes back here. */}
        {invites.length === 0 && (
          <a
            href={shop.messenger}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline mt-8 max-sm:w-full md:mt-14"
          >
            Send {shop.barber.name} your feedback
          </a>
        )}
      </div>
    </section>
  );
}

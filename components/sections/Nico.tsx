import Image from "next/image";
import { shop } from "@/config/shop";

export default function Nico() {
  const { name, surname, role } = shop.barber;
  return (
    <section
      id="nico"
      data-sc-act="nico"
      aria-labelledby="nico-title"
      className="relative isolate flex flex-col overflow-hidden bg-background pt-14 md:min-h-[calc(55vw+1.5rem)] md:justify-end md:pt-16 md:pb-16 2xl:justify-center"
    >
      <div className="wrap">
        {/* White with difference blending: the letters invert where they cross the panel. On laptops the width makes
            the name end right along the slash (first value up to the 90rem wrap, second above it). */}
        <h2
          id="nico-title"
          data-nico-name
          className="@container relative z-10 whitespace-nowrap text-white mix-blend-difference md:w-[min(50vw+5.4rem,11vw+40.6rem)]"
        >
          <span className="block text-[36.2cqi] leading-[0.8]">{name}</span>{" "}
          <span className="block text-[19cqi] leading-[0.9]">{surname}</span>
        </h2>
      </div>

      {/* On phones the panel starts between the two lines of the name. Panel behind the name, Nico in front of it, both cut by the same slash (which also hides where his sleeves end). */}
      <div className="relative mt-[calc(5px-17vw)] ml-auto aspect-[11/15] w-[92%] max-w-[32rem] md:absolute md:inset-y-0 md:right-0 md:mt-0 md:aspect-auto md:w-[46vw] md:max-w-none">
        <div data-nico-panel className="cut-frame absolute inset-0">
          <div className="bg-foreground" />
        </div>
        <div className="cut-frame absolute inset-0 z-20">
          <div>
            <div data-nico-photo className="absolute inset-0">
              {/* Same photo in a black shirt (dark mode) and a white shirt (light mode); the hidden one is never downloaded. */}
              {[
                { shirt: "black", show: "hidden dark:block" },
                { shirt: "white", show: "dark:hidden" },
              ].map(({ shirt, show }) => (
                <Image
                  key={shirt}
                  src={`/images/nico/nico-${shirt}-1280.webp`}
                  alt={`${name}, barber and owner of Daily Grind`}
                  width={1280}
                  height={1791}
                  sizes="(min-width: 768px) 47vw, 95vw"
                  quality={80}
                  className={`absolute bottom-0 -left-[0.5%] h-auto w-[101%] max-w-none translate-y-[9.3%] ${show}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap pt-7 pb-14 md:pt-8 md:pb-0">
        <div className="max-w-md md:max-w-[min(38rem,42vw)]">
          <p className="font-display text-xl md:text-2xl lg:text-3xl">{role}</p>
          {/* TODO confirm with Nico: his own words about himself and the shop */}
          <p className="mt-3 text-2xl leading-snug font-semibold md:mt-5 lg:text-3xl lg:leading-snug 2xl:text-4xl">
            One chair, one barber, so every cut gets his full attention.
          </p>
          <p className="mt-4 text-lg text-muted-foreground lg:text-lg 2xl:text-xl">
            Daily Grind is {name}&apos;s new shop on {shop.address.street},{" "}
            {shop.address.locality}. Clean fades, sharp line-ups and simple
            shaved designs.
          </p>
        </div>
      </div>
    </section>
  );
}

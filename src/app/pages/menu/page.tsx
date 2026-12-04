import ButtonLink from "@/lib/components/button-link"
import type { Metadata } from "next"
import Reveal from "@/lib/components/reveal"
import SoupVisual from "@/lib/components/soup-visual"
import { inspirations, menuItems, squareOrderUrl } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Seasonal Menu | SoulFire Soups",
  description:
    "Explore SoulFire Soups' small-batch soups, rooted in Southern Black and Caribbean traditions and shaped by global flavors.",
}

export default function MenuPage() {
  return (
    <div className="paper-grain bg-brand-cream">
      <section className="brand-grain mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <h1 className="font-display text-5xl font-bold leading-tight text-brand-brown md:text-6xl">
            Experiences Told Through Soup
          </h1>
        </div>
        <div className="grid content-start gap-6 text-lg leading-8 text-brand-brown/80">
          <p>Our menu evolves with the seasons, drawing on fresh ingredients and flavors rooted in Black, Southern, and Caribbean culinary traditions. From the early soup parties to the soups we create today, each bowl reflects a thoughtful balance of flavor, texture, and creativity.</p>
          <p>Our seasonal collection changes throughout the year, with a rotating selection of soups available each week. Check the weekly menu to see what's currently available.</p>
          <ButtonLink href={squareOrderUrl} external>
            View Weekly Seasonal Menu
          </ButtonLink>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10">
          <h2 className="font-display text-4xl font-bold text-brand-brown">Fall &amp; Winter Soups</h2>
          {menuItems.map((item, index) => (
            <Reveal key={item.name}>
              <article className={`grid gap-0 border-y border-brand-brown/18 bg-brand-blush lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <SoupVisual
                  color={item.color}
                  label={item.tag}
                  className="min-h-[360px]"
                  image={item.image}
                  alt={item.alt}
                  priority={index === 0}
                />
                <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-red">
                    {item.tag}
                  </p>
                  <h2 className="mt-4 font-display text-4xl font-bold text-brand-brown">
                    {item.name}
                  </h2>
                  <p className="mt-3 text-sm font-bold text-brand-green">
                    {item.dietary}
                  </p>
                  <p className="mt-5 text-lg leading-8 text-brand-brown/76">
                    {item.detail}
                  </p>
                  <p className="mt-6 text-sm uppercase tracking-[0.16em] text-brand-brown/55">
                    {item.ingredients.join(" / ")}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell bg-brand-cream">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold text-brand-brown">
            Ready for a bowl?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-brown/72">
            Ordering, availability, and seasonal offerings are hosted through
            Square.
          </p>
          <div className="mt-8">
            <ButtonLink href={squareOrderUrl} external>
              Order Online
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}

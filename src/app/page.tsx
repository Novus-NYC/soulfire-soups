import Link from "next/link"
import ButtonLink from "@/lib/components/button-link"
import Reveal from "@/lib/components/reveal"
import SoupVisual from "@/lib/components/soup-visual"
import { brandPromise, inspirations, menuItems, photos, squareOrderUrl, stockImages, values } from "@/lib/site-data"

export default function HomePage() {
  return (
    <div className="paper-grain">
      <section className="brand-grain bg-brand-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-28 lg:min-h-[760px] lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:pt-32">
          <div className="min-w-0 max-w-[19rem] min-[430px]:max-w-2xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-brand-gold">
              Ignite Flavor. Celebrate Soul.
            </p>
            <h1 className="max-w-full font-display text-[2.72rem] font-bold leading-[0.98] text-[#c45f3d] min-[430px]:text-6xl md:text-7xl lg:text-[3.9rem]">
              <span className="block">Where</span>
              <span className="block">Food,</span>
              <span className="block">Culture,</span>
              <span className="block md:inline">and</span>
              <span className="block">Community Meet</span>
            </h1>
            <p className="mt-7 text-measure text-lg leading-8 text-brand-ink/76">
              Every bowl has a story. Ours began with a family sweet potato
              pudding recipe, then grew through years of friends gathering to
              cook, taste, debate, and share. Today, SoulFire Soups makes small-batch
              soups with comfort, choice, and connection at the center.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={squareOrderUrl} external>
                Order Online
              </ButtonLink>
              <ButtonLink href="/pages/menu" variant="secondary">
                Explore the Menu
              </ButtonLink>
            </div>
          </div>

          <div className="grid min-w-0 gap-4 md:grid-cols-[1fr_0.58fr] md:items-end">
            <div className="grid gap-4">
              <SoupVisual
                color="#366834"
                label="the craft of gathering"
                className="min-h-52"
                image="/photos/FamilyGathering.png"
                alt="Friends and family gathering around a table"
                priority
              />
              <SoupVisual
                color="#cc2127"
                label="a slow-built simmer"
                className="min-h-[420px]"
                image="/photos/SimmeringPot.png"
                alt="A pot of homemade soup simmering with fresh ingredients"
                priority
              />
            </div>
            <div className="grid gap-4">
              <SoupVisual
                color="#d99b2d"
                label="roots in every bowl"
                className="min-h-56"
                image={photos.southernComfort}
                alt="Southern Comfort with collard greens and black-eyed peas"
              />

            </div>
          </div>
        </div>
      </section>

      <section className="section-shell bg-brand-blush">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
                Seasonal menu preview
              </p>
              <h2 className="font-display text-4xl font-bold text-brand-brown md:text-6xl">
                Bowls with a point of view.
              </h2>
            </div>
            <ButtonLink href="/pages/menu" variant="secondary">
              View Full Seasonal Menu
            </ButtonLink>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-3">
            {menuItems.slice(0, 3).map((item) => (
              <Reveal key={item.name} className="group">
                <article className="grid gap-5">
                  <SoupVisual
                    color={item.color}
                    label={item.tag}
                    className="transition duration-300 group-hover:-translate-y-1"
                    image={item.image}
                    alt={item.alt}
                  />
                  <div className="border-t border-brand-brown/20 pt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                    {item.tag}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold text-brand-brown">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-sm font-bold text-brand-green">
                      {item.dietary}
                    </p>
                    <p className="mt-3 text-base leading-7 text-brand-brown/75">
                      {item.detail}
                    </p>
                    <p className="mt-4 text-sm text-brand-brown/58">
                      {item.ingredients.join(" • ")}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-brand-cream">
        <Reveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <SoupVisual
            color="#5a3e2c"
            label="Patricia, founder"
            tone="light"
            className="min-h-[420px]"
            image={photos.patricia}
            alt="Patricia, founder of SoulFire Soups, in her kitchen"
          />
          <div className="self-center">
            <h2 className="font-display text-4xl font-bold leading-tight text-brand-brown md:text-5xl">The Soul Behind the Fire</h2>
            <p className="mt-7 text-lg leading-8 text-brand-brown/78">From Pudding & Pie gatherings to spirited soup competitions, discover how SoulFire Soups began.</p>
            <Link
              href="/pages/about"
              className="mt-7 inline-flex border-b-2 border-brand-gold pb-1 text-sm font-bold uppercase tracking-wide text-brand-green"
            >
              Read Our Story
            </Link>
          </div>
        </Reveal>
      </section>


    </div>
  )
}

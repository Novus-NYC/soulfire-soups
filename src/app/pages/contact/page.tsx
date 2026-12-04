import type { Metadata } from "next"
import SoupVisual from "@/lib/components/soup-visual"
import { squareOrderUrl, photos } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Contact | SoulFire Soups",
  description: "Order current SoulFire Soups batches or ask about seasonal offerings.",
}

export default function ContactPage() {
  return (
    <div className="paper-grain bg-brand-cream px-5 pb-16 pt-32 lg:px-8 lg:pt-40">
      <section className="brand-grain mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
            Contact
          </p>
          <h1 className="font-display text-5xl font-bold leading-tight text-brand-brown md:text-6xl">
            Need soup for your table?
          </h1>
        </div>
        <div className="grid gap-6">
          <SoupVisual
            color="#cc2127"
            label=""
            className="min-h-[250px]"
            image={photos.southernComfort}
            alt="Southern Comfort soup with collard greens and black-eyed peas"
            priority
          />
          <div className="border-y border-brand-brown/20 py-6">
            <p className="text-lg leading-8 text-brand-brown/85"><a className="underline" href={squareOrderUrl}>Click here to explore our weekly seasonal soup menu</a> and order through Square.</p>
            <p className="mt-4 text-lg leading-8 text-brand-brown/85">Have a question, special request, or event in mind? I’d love to hear from you at <a className="underline" href="mailto:soulfiresoups@gmail.com">soulfiresoups@gmail.com</a>.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

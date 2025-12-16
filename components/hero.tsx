import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Fresh Groceries Delivered to Your Door
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              Shop from thousands of fresh products and get them delivered within hours. Quality guaranteed.
            </p>
            <div className="flex gap-4">
              <Link href="/products">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Shop Now
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden h-64 md:h-80 shadow-xl">
            <Image src="/fresh-groceries-vegetables-fruits-basket.jpg" alt="Fresh Groceries" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

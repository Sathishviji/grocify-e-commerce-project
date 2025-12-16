import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">About Grocify</h1>
        <p className="text-xl text-muted-foreground">
          Bringing fresh groceries to your doorstep with quality and convenience
        </p>
      </div>

      {/* Mission Section */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="bg-card p-8 rounded-lg border border-border">
          <h2 className="text-2xl font-bold text-primary mb-4">Our Mission</h2>
          <p className="text-foreground leading-relaxed">
            At Grocify, we believe that quality groceries should be accessible to everyone. Our mission is to
            revolutionize the way people shop for groceries by providing a seamless online platform that delivers fresh,
            high-quality products directly to your home. We partner with local farmers and trusted suppliers to ensure
            every item meets our strict quality standards.
          </p>
        </div>

        <div className="bg-card p-8 rounded-lg border border-border">
          <h2 className="text-2xl font-bold text-primary mb-4">Our Vision</h2>
          <p className="text-foreground leading-relaxed">
            We envision a future where grocery shopping is convenient, affordable, and sustainable. By leveraging
            technology and building strong relationships with our suppliers, we aim to become the most trusted online
            grocery platform in the region, known for our commitment to quality, customer service, and environmental
            responsibility.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-secondary p-6 rounded-lg">
            <div className="text-3xl mb-3">🌱</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Quality</h3>
            <p className="text-muted-foreground">
              We source only the freshest and highest quality products from trusted suppliers and local farmers.
            </p>
          </div>

          <div className="bg-secondary p-6 rounded-lg">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Speed</h3>
            <p className="text-muted-foreground">
              Fast and reliable delivery ensures your groceries arrive fresh and on time, every time.
            </p>
          </div>

          <div className="bg-secondary p-6 rounded-lg">
            <div className="text-3xl mb-3">💚</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Care</h3>
            <p className="text-muted-foreground">
              We care about our customers, our community, and the environment we all share.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary text-primary-foreground p-12 rounded-lg mb-16">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">50K+</div>
            <p className="text-sm opacity-90">Happy Customers</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">10K+</div>
            <p className="text-sm opacity-90">Products Available</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">500+</div>
            <p className="text-sm opacity-90">Partner Suppliers</p>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">24/7</div>
            <p className="text-sm opacity-90">Customer Support</p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Why Choose Grocify?</h2>
        <ul className="space-y-4">
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl">✓</span>
            <div>
              <h3 className="font-bold text-foreground mb-1">Fresh & Quality Assured</h3>
              <p className="text-muted-foreground">
                All products are carefully selected and quality checked before delivery
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl">✓</span>
            <div>
              <h3 className="font-bold text-foreground mb-1">Fast Delivery</h3>
              <p className="text-muted-foreground">Same-day and next-day delivery options available in most areas</p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl">✓</span>
            <div>
              <h3 className="font-bold text-foreground mb-1">Competitive Prices</h3>
              <p className="text-muted-foreground">Best prices with regular discounts and loyalty rewards</p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl">✓</span>
            <div>
              <h3 className="font-bold text-foreground mb-1">Secure Shopping</h3>
              <p className="text-muted-foreground">Safe and secure payment options with buyer protection</p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-primary text-2xl">✓</span>
            <div>
              <h3 className="font-bold text-foreground mb-1">Excellent Support</h3>
              <p className="text-muted-foreground">24/7 customer support to help with any questions or concerns</p>
            </div>
          </li>
        </ul>
      </div>

      {/* Contact Section */}
      <div className="bg-card p-8 rounded-lg border border-border text-center">
        <h2 className="text-2xl font-bold text-primary mb-4">Get in Touch</h2>
        <p className="text-muted-foreground mb-6">Have questions? We'd love to hear from you. Contact us anytime.</p>
        <div className="space-y-2">
          <p className="text-foreground">
            <strong>Email:</strong> support@grocify.com
          </p>
          <p className="text-foreground">
            <strong>Phone:</strong> +1 (555) 123-4567
          </p>
          <p className="text-foreground">
            <strong>Address:</strong> 123 Fresh Street, Green City, GC 12345
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}

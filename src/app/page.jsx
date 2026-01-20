import Link from "next/link";
import { FaRocket, FaStar, FaShieldAlt } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Section 1: Hero */}
      <section className="hero min-h-[60vh] bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Welcome to Zenith</h1>
            <p className="py-6">The premium marketplace for exclusive products.</p>
            <Link href="/products" className="btn btn-primary">Shop Now</Link>
          </div>
        </div>
      </section>

      {/* Section 2: Features */}
      <section className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <FaRocket />, title: "Fast Delivery", desc: "24h Shipping" },
          { icon: <FaStar />, title: "Top Quality", desc: "Verified Products" },
          { icon: <FaShieldAlt />, title: "Secure", desc: "Safe Payments" }
        ].map((f, i) => (
          <div key={i} className="card bg-base-100 shadow-xl border">
            <div className="card-body items-center text-center">
              <div className="text-4xl text-primary mb-2">{f.icon}</div>
              <h2 className="card-title">{f.title}</h2>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Section 3: About */}
      <section className="bg-neutral text-neutral-content py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="max-w-2xl mx-auto">We connect buyers with the best products from around the globe.</p>
        </div>
      </section>

      {/* Section 4: Stats */}
      <section className="container mx-auto px-4 flex justify-center gap-8">
        <div className="stat place-items-center">
          <div className="stat-value">3K+</div>
          <div className="stat-desc">Products</div>
        </div>
        <div className="stat place-items-center">
          <div className="stat-value text-primary">50k+</div>
          <div className="stat-desc">Users</div>
        </div>
      </section>

      {/* Section 5: Testimonials */}
      <section className="bg-base-200 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Testimonials</h2>
          <div className="italic text-lg">"Best shopping experience ever!" - User 123</div>
        </div>
      </section>

      {/* Section 6: Newsletter */}
      <section className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Join Newsletter</h2>
        <div className="join">
          <input className="input input-bordered join-item" placeholder="Email" />
          <button className="btn btn-primary join-item">Subscribe</button>
        </div>
      </section>

      {/* Section 7: FAQ */}
      <section className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl font-bold text-center mb-6">FAQ</h2>
        <div className="collapse collapse-arrow bg-base-200 mb-2">
          <input type="radio" name="my-accordion-2" defaultChecked /> 
          <div className="collapse-title text-xl font-medium">Is shipping free?</div>
          <div className="collapse-content"><p>Yes, on orders over $50.</p></div>
        </div>
        <div className="collapse collapse-arrow bg-base-200">
          <input type="radio" name="my-accordion-2" /> 
          <div className="collapse-title text-xl font-medium">Return policy?</div>
          <div className="collapse-content"><p>30 days money back guarantee.</p></div>
        </div>
      </section>
    </div>
  );
}
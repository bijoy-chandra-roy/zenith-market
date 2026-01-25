import { FaQuoteLeft } from "react-icons/fa";

const Testimonials = () => {
  const reviews = [
    { id: 1, name: "Alice Doe", text: "Best shopping experience ever! Fast delivery.", role: "Verified Buyer" },
    { id: 2, name: "John Smith", text: "Quality is top-notch. Highly recommended.", role: "Regular Customer" },
    { id: 3, name: "Emma Wilson", text: "Customer support was super helpful.", role: "VIP Member" },
  ];

  return (
    <section className="bg-base-200 py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="card bg-base-100 shadow-lg p-6">
              <div className="card-body">
                <FaQuoteLeft className="text-4xl text-primary/20 mb-4 mx-auto" />
                <p className="italic mb-4">"{review.text}"</p>
                <div className="mt-auto">
                  <h3 className="font-bold">{review.name}</h3>
                  <span className="text-xs text-gray-500">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
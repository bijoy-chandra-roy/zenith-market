import { FaRocket, FaStar, FaShieldAlt } from "react-icons/fa";

const Features = () => {
  const featuresList = [
    { icon: <FaRocket />, title: "Fast Delivery", desc: "24h Shipping" },
    { icon: <FaStar />, title: "Top Quality", desc: "Verified Products" },
    { icon: <FaShieldAlt />, title: "Secure", desc: "Safe Payments" },
  ];

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featuresList.map((f, i) => (
          <div key={i} className="card bg-base-100 shadow-xl border">
            <div className="card-body items-center text-center">
              <div className="text-4xl text-primary mb-2">{f.icon}</div>
              <h2 className="card-title">{f.title}</h2>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
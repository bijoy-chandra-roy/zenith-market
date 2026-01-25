const Newsletter = () => {
  return (
    <section className="py-20 bg-base-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Subscribe to our Newsletter</h2>
        <p className="mb-8 text-gray-500">
          Get the latest updates and exclusive offers directly in your inbox.
        </p>
        <div className="join">
          <input
            className="input input-bordered join-item w-full max-w-xs"
            placeholder="Email address"
          />
          <button className="btn btn-primary join-item">Subscribe</button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
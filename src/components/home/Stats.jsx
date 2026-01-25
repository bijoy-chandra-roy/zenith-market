const Stats = () => {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="stats shadow w-full bg-base-100">
        <div className="stat place-items-center">
          <div className="stat-value">3K+</div>
          <div className="stat-desc">Products</div>
        </div>
        <div className="stat place-items-center">
          <div className="stat-value text-primary">50k+</div>
          <div className="stat-desc">Users</div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
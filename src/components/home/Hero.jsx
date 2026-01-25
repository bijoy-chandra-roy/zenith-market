import Link from "next/link";

const Hero = () => {
    return (
        <section className="hero min-h-[60vh] bg-base-200">
            <div className="hero-content text-center">
                <div className="max-w-md">
                    <h1 className="text-5xl font-bold">Welcome to Zenith</h1>
                    <p className="py-6">The premium marketplace for exclusive products.</p>
                    <Link href="/products" className="btn btn-primary">
                        Shop Now
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
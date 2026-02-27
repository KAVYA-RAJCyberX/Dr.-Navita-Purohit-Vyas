import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CheckCircle, ArrowLeft, Calendar } from "lucide-react";
import { Header } from "@/components/Header";
import { getServiceBySlug } from "@/data/services";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const ServiceDetailPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const service = getServiceBySlug(slug ?? "");

    if (!service) {
        return (
            <>
                <Helmet>
                    <title>Service Not Found | Dr. Navita Purohit Vyas</title>
                    <meta name="robots" content="noindex" />
                </Helmet>
                <Header />
                <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground px-6 text-center pt-32">
                    <div className="w-16 h-16 rounded-full bg-teal-light flex items-center justify-center mb-6">
                        <span className="text-2xl">🔍</span>
                    </div>
                    <h1 className="font-display text-3xl font-bold mb-3">Service Not Found</h1>
                    <p className="text-muted-foreground mb-8 max-w-md">
                        We couldn't find that service. Please browse our full list of services below.
                    </p>
                    <Link to="/#services">
                        <Button variant="hero" size="lg">
                            <ArrowLeft className="w-4 h-4" />
                            View All Services
                        </Button>
                    </Link>
                </div>
            </>
        );
    }

    return (
        <>
            <Helmet>
                <title>{service.seoTitle}</title>
                <meta name="description" content={service.seoDescription} />
                <meta name="keywords" content={service.keywords.join(", ")} />
                <meta property="og:title" content={service.seoTitle} />
                <meta property="og:description" content={service.seoDescription} />
                <meta
                    property="og:url"
                    content={`https://www.drnavitapurohitvyas.com/services/${service.slug}`}
                />
                <meta property="og:image" content={service.image} />
                <link
                    rel="canonical"
                    href={`https://www.drnavitapurohitvyas.com/services/${service.slug}`}
                />
            </Helmet>

            <Header />

            {/* Hero */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                {/* Background image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-foreground/70" />
                </div>

                <div className="container relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Link
                            to="/#services"
                            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors mb-6 text-sm"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to All Services
                        </Link>

                        <span className="inline-block px-4 py-1.5 bg-teal/80 text-primary-foreground text-sm font-medium rounded-full mb-4">
                            Pain Management
                        </span>

                        <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 max-w-3xl">
                            {service.name}
                        </h1>
                        <p className="text-lg text-primary-foreground/80 max-w-2xl">
                            {service.shortDescription}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main content */}
            <section className="py-20 bg-background">
                <div className="container">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Description */}
                        <div className="lg:col-span-2">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                                    About This Treatment
                                </h2>
                                <p className="text-muted-foreground leading-relaxed text-lg mb-10">
                                    {service.fullDescription}
                                </p>

                                <h3 className="font-display text-xl font-semibold text-foreground mb-5">
                                    Key Benefits
                                </h3>
                                <ul className="space-y-3">
                                    {service.benefits.map((benefit) => (
                                        <li key={benefit} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                                            <span className="text-muted-foreground">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>

                        {/* Sidebar CTA */}
                        <div className="lg:col-span-1">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-card rounded-2xl p-8 shadow-card border border-border sticky top-28"
                            >
                                <div className="w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center mb-5">
                                    <Calendar className="w-6 h-6 text-teal" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                                    Book a Consultation
                                </h3>
                                <p className="text-muted-foreground text-sm mb-6">
                                    Schedule an appointment with Dr. Navita Purohit Vyas to discuss your{" "}
                                    {service.name.toLowerCase()} treatment options.
                                </p>
                                <Link to="/#appointment">
                                    <Button variant="hero" size="lg" className="w-full">
                                        <Calendar className="w-4 h-4" />
                                        Book Appointment
                                    </Button>
                                </Link>
                                <div className="mt-4 pt-4 border-t border-border">
                                    <p className="text-xs text-muted-foreground text-center">
                                        Kokilaben Dhirubhai Ambani Hospital
                                        <br />
                                        Andheri West, Mumbai
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-foreground py-8">
                <div className="container text-center">
                    <p className="text-primary-foreground/50 text-sm">
                        © {new Date().getFullYear()} Dr. Navita Purohit Vyas. All rights reserved.
                    </p>
                    <div className="flex justify-center gap-6 mt-3">
                        <Link
                            to="/privacy-policy"
                            className="text-primary-foreground/50 hover:text-teal transition-colors text-sm"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            to="/terms"
                            className="text-primary-foreground/50 hover:text-teal transition-colors text-sm"
                        >
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default ServiceDetailPage;

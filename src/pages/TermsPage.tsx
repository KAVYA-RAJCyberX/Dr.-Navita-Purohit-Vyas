import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText } from "lucide-react";

const currentYear = new Date().getFullYear();

const TermsPage = () => {
    return (
        <>
            <Helmet>
                <title>Terms of Service | Dr. Navita Purohit Vyas</title>
                <meta
                    name="description"
                    content="Terms of Service for the official website of Dr. Navita Purohit Vyas, Pain Management Specialist at Kokilaben Hospital, Mumbai."
                />
                <meta name="robots" content="noindex" />
            </Helmet>

            <Header />

            {/* Hero */}
            <section className="pt-32 pb-16 bg-secondary/30">
                <div className="container">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 text-sm"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center">
                            <FileText className="w-6 h-6 text-teal" />
                        </div>
                        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                            Terms of Service
                        </h1>
                    </div>
                    <p className="text-muted-foreground">Last updated: February 2026</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-16 bg-background">
                <div className="container max-w-3xl">
                    <div className="prose prose-muted max-w-none space-y-8">
                        <div>
                            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                                1. Acceptance of Terms
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                By accessing and using this website, you accept and agree to be bound by
                                the terms and provisions of this agreement. If you do not agree to these
                                terms, please do not use this website.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                                2. Medical Disclaimer
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                The information provided on this website is for general informational purposes
                                only and does not constitute medical advice. Always consult with a qualified
                                healthcare provider for diagnosis and treatment of medical conditions.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                                3. Appointment Booking
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Submitting an appointment request through this website does not guarantee an
                                appointment. All appointments are subject to availability and confirmation by
                                our team. We will contact you to confirm your appointment details.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                                4. Intellectual Property
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                All content on this website, including text, images, and design elements, is
                                the property of Dr. Navita Purohit Vyas and is protected by applicable
                                intellectual property laws.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                                5. Contact Us
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                If you have any questions about these Terms of Service, please contact us at{" "}
                                <a
                                    href="mailto:drnavita.nv@gmail.com"
                                    className="text-teal hover:underline"
                                >
                                    drnavita.nv@gmail.com
                                </a>
                                .
                            </p>
                        </div>

                        <div className="pt-4 border-t border-border">
                            <p className="text-sm text-muted-foreground italic">
                                Note: This is a placeholder Terms of Service. Full legal content to be added by Dr. Navita / legal
                                counsel before public launch.
                            </p>
                        </div>
                    </div>

                    <div className="mt-12">
                        <Link to="/">
                            <Button variant="outline">
                                <ArrowLeft className="w-4 h-4" />
                                Return to Home
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-foreground py-8">
                <div className="container text-center">
                    <p className="text-primary-foreground/50 text-sm">
                        © {currentYear} Dr. Navita Purohit Vyas. All rights reserved.
                    </p>
                </div>
            </footer>
        </>
    );
};

export default TermsPage;

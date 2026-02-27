import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const currentYear = new Date().getFullYear();

const PrivacyPolicyPage = () => {
    return (
        <>
            <Helmet>
                <title>Privacy Policy | Dr. Navita Purohit Vyas</title>
                <meta
                    name="description"
                    content="Privacy Policy for the official website of Dr. Navita Purohit Vyas, Pain Management Specialist at Kokilaben Hospital, Mumbai."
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
                            <ShieldCheck className="w-6 h-6 text-teal" />
                        </div>
                        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                            Privacy Policy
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
                                1. Information We Collect
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                When you use our online appointment booking form, we collect your name, email
                                address, phone number, preferred appointment date, and any notes you choose to
                                share. This information is used solely for appointment scheduling purposes.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                                2. How We Use Your Information
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Your personal information is used to schedule and confirm appointments with
                                Dr. Navita Purohit Vyas. We do not sell, trade, or otherwise transfer your
                                personal information to outside parties.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                                3. Data Security
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We implement appropriate technical and organisational measures to protect your
                                personal information against unauthorised or unlawful processing, accidental
                                loss, destruction, or damage.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                                4. Contact Us
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                If you have any questions about this Privacy Policy, please contact us at{" "}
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
                                Note: This is a placeholder Privacy Policy. Full legal content to be added by Dr. Navita / legal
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

export default PrivacyPolicyPage;

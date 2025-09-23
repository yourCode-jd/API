import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
                {/* Logo & Description */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-3">Logo</h2>
                    <p className="text-sm">
                        A simple landing page built with Next.js, TypeScript and Tailwind
                        CSS.
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link href="#features" className="hover:text-white">
                                Features
                            </Link>
                        </li>
                        <li>
                            <Link href="#about" className="hover:text-white">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link href="#contact" className="hover:text-white">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link href="#features" className="hover:text-white">
                                Features
                            </Link>
                        </li>
                        <li>
                            <Link href="#about" className="hover:text-white">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link href="#contact" className="hover:text-white">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Social */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
                    <ul className="flex gap-4">
                        <li>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                className="hover:text-white"
                            >
                                Twitter
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://github.com"
                                target="_blank"
                                className="hover:text-white"
                            >
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                className="hover:text-white"
                            >
                                LinkedIn
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Line */}
            <div className="mt-8 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
                © {new Date().getFullYear()} MyLanding. All rights reserved.
            </div>
        </footer>
    );
}

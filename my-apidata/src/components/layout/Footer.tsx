import Link from "next/link";
import data from "../../data/landing.json";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">

                {/* Logo & Description */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-3">{data.footer.logo}</h2>
                    <p className="text-sm">{data.footer.description}</p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
                    <ul className="space-y-2">
                        {data.footer.links.map((link, index) => (
                            <li key={index}>
                                <Link href={link.href} className="hover:text-white">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Page Anchors (optional static links) */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Navigation</h3>
                    <ul className="space-y-2">
                        {data.footer.links.map((link, index) => (
                            <li key={index}>
                                <Link href={link.href} className="hover:text-white">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Social Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
                    <ul className="flex gap-4">
                        {data.footer.socials.map((social, index) => (
                            <li key={index}>
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white"
                                >
                                    {social.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

            {/* Bottom Line */}
            <div className="mt-8 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
                © {new Date().getFullYear()} {data.footer.logo}. All rights reserved.
            </div>
        </footer>
    );
}

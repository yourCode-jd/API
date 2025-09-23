export type NavLink = {
  label: string;
  href: string;
};

export type Header = {
  logo: string;
  navLinks: NavLink[];
};

export type Hero = {
  title: string;
  subtitle: string;
  button: string;
};

export type AboutCard = {
  title: string;
  desc: string;
};

export type About = {
  title: string;
  description: string;
  cards: AboutCard[];
};

export type Feature = {
  icon: string;
  title: string;
  desc: string;
};

export type Features = {
  title: string;
  items: Feature[];
};

export type TestimonialItem = {
  quote: string;
  author: string;
};

export type Testimonials = {
  title: string;
  items: TestimonialItem[];
};

export type CTA = {
  title: string;
  button: string;
};

export type FooterLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Footer = {
  logo: string;
  description: string;
  links: FooterLink[];
  socials: SocialLink[];
};

export type LandingData = {
  header: Header;
  hero: Hero;
  about: About;
  features: Features;
  testimonials: Testimonials;
  cta: CTA;
  footer: Footer;
};

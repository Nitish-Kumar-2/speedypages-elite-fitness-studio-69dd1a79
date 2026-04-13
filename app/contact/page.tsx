import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Elite Fitness Studio - Contact Us - Elite Fitness Studio",
  description: "Reach out to Elite Fitness Studio for inquiries and personalized fitness solutions."
};

export default function ContactPage() {
  const headerProps = {
    'logo': 'Elite Fitness Studio',
    'navigation': [
        {
            'label': 'Home',
            'path': '/'
        },
        {
            'label': 'Trainers',
            'path': '/trainers'
        },
        {
            'label': 'Membership',
            'path': '/membership'
        },
        {
            'label': 'Contact',
            'path': '/contact'
        }
    ]
};
  const heroProps = {
    'headline': 'Unleash Your Potential with Elite Fitness',
    'subheadline': 'Discover amazing features and services',
    'primaryCta': 'Contact Us',
    'secondaryCta': 'Visit Us',
    'title': 'Get in Touch with Us',
    'tagline': 'We'd love to hear from you! Reach out for inquiries or to schedule a visit.'
};
  const contactformProps = {
    'title': 'Get in Touch',
    'subtitle': 'We are here to help you on your fitness journey!'
};
  const ctaProps = {
    'title': 'Join Us Today!',
    'description': 'Start your journey towards a healthier lifestyle with our expert guidance and supportive community.',
    'primaryButton': 'Get Started',
    'secondaryButton': 'Learn More'
};
  const footerProps = {
    'companyName': 'Elite Fitness Studio',
    'copyright': '© 2026 Elite Fitness Studio. All rights reserved',
    'links': [
        {
            'label': 'Privacy',
            'path': '/privacy'
        },
        {
            'label': 'Terms',
            'path': '/terms'
        }
    ]
};

  return (
    <main className="min-h-screen">
      <Header {...headerProps} />
      <Hero {...heroProps} />
      <ContactForm {...contactformProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}
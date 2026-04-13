import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Elite Fitness Studio - Membership Options - Elite Fitness Studio",
  description: "Explore flexible membership plans tailored for health-conscious professionals."
};

export default function MembershipPage() {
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
    'primaryCta': 'Sign Up Now',
    'secondaryCta': 'View Plans',
    'title': 'Choose Your Membership Plan',
    'tagline': 'Join our fitness community with flexible membership options to suit your lifestyle.'
};
  const servicesProps = {
    'title': 'Our Services',
    'subtitle': 'Explore the fitness solutions we offer',
    'services': [
        {
            'icon': 'Dumbbell',
            'title': 'Personal Training',
            'description': 'One-on-one customized workout plans with certified trainers focusing on your specific goals.',
            'price': '$75/session'
        },
        {
            'icon': 'Users',
            'title': 'Group Classes',
            'description': 'High-energy group sessions including HIIT, yoga, spinning, and strength training.',
            'price': '$25/class'
        },
        {
            'icon': 'Heart',
            'title': 'Nutrition Coaching',
            'description': 'Personalized meal plans and dietary guidance from certified nutritionists to help you achieve your fitness goals.',
            'price': '$150/month'
        },
        {
            'icon': 'Dumbbell',
            'title': 'Wellness Programs',
            'description': 'Holistic wellness programs that integrate fitness, nutrition, and mental health for a balanced lifestyle.',
            'price': '$200/month'
        },
        {
            'icon': 'Users',
            'title': 'Family Fitness',
            'description': 'Fun and engaging fitness activities designed for families to enjoy together.',
            'price': '$50/family session'
        }
    ]
};
  const benefitsProps = {
    'title': 'Our Benefits',
    'benefits': [
        {
            'icon': 'Coffee',
            'title': 'Personal Training',
            'description': 'Receive personalized workout plans tailored to your fitness goals, ensuring optimal results.'
        },
        {
            'icon': 'Users',
            'title': 'Group Classes',
            'description': 'Join our vibrant community in a variety of energizing group classes designed for all fitness levels.'
        },
        {
            'icon': 'Star',
            'title': 'Nutrition Guidance',
            'description': 'Get expert advice on nutrition and meal planning to complement your fitness journey.'
        },
        {
            'icon': 'Users',
            'title': 'Flexible Hours',
            'description': 'Enjoy access to our facilities with flexible hours that fit your busy schedule.'
        },
        {
            'icon': 'Coffee',
            'title': 'Wellness Programs',
            'description': 'Participate in wellness programs that promote overall health and well-being.'
        }
    ]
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
      <Services {...servicesProps} />
      <Benefits {...benefitsProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}
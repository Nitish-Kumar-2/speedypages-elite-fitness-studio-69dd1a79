import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  const headerProps = {
    'logo': 'Elite Fitness Studio',
    'navigation': [
        {
            'label': 'Home',
            'path': '/'
        },
        {
            'label': 'About Us',
            'path': '/about'
        },
        {
            'label': 'Services',
            'path': '/services'
        },
        {
            'label': 'Testimonials',
            'path': '/testimonials'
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
    'primaryCta': 'Join Us Now',
    'secondaryCta': 'Learn More',
    'title': 'Unleash Your Potential with Elite Fitness',
    'tagline': 'At Elite Fitness Studio, we offer personalized training programs and group classes tailored for health-conscious professionals looking to elevate their fitness journey.'
};
  const featuresProps = {
    'title': 'Why Choose Elite Fitness Studio',
    'subtitle': 'We provide innovative fitness solutions to meet your unique needs.',
    'features': [
        {
            'icon': 'Zap',
            'title': 'Personalized Training',
            'description': 'Tailored fitness plans designed just for you.'
        },
        {
            'icon': 'Users',
            'title': 'Dynamic Group Classes',
            'description': 'Join a community and enjoy motivating group workouts.'
        },
        {
            'icon': 'Shield',
            'title': 'Holistic Wellness Programs',
            'description': 'Comprehensive programs addressing fitness, nutrition, and wellness.'
        }
    ]
};
  const statsProps = {
    'title': 'Our Impact',
    'stats': [
        {
            'number': '1000+',
            'label': 'Happy Clients',
            'icon': 'Users'
        },
        {
            'number': '98%',
            'label': 'Client Satisfaction',
            'icon': 'Star'
        },
        {
            'number': '5+',
            'label': 'Years of Excellence',
            'icon': 'Award'
        }
    ]
};
  const testimonialsProps = {
    'title': 'What Our Clients Say',
    'testimonials': [
        {
            'name': 'John Doe',
            'role': 'Marketing Manager',
            'feedback': 'Elite Fitness has completely transformed my approach to health and fitness!',
            'rating': 5
        },
        {
            'name': 'Jane Smith',
            'role': 'Software Engineer',
            'feedback': 'The group classes are invigorating and the trainers truly care about my progress!',
            'rating': 5
        }
    ]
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
  const ctaProps = {
    'title': 'Join Us Today!',
    'description': 'Start your journey towards a healthier lifestyle with our expert guidance and supportive community.',
    'primaryButton': 'Get Started',
    'secondaryButton': 'Learn More'
};
  const footerProps = {
    'companyName': 'Elite Fitness Studio',
    'copyright': 'All rights reserved.',
    'links': [
        {
            'label': 'Home',
            'path': '/'
        },
        {
            'label': 'About Us',
            'path': '/about'
        },
        {
            'label': 'Services',
            'path': '/services'
        },
        {
            'label': 'Contact',
            'path': '/contact'
        },
        {
            'label': 'Privacy Policy',
            'path': '/privacy'
        }
    ]
};

  return (
    <main className="min-h-screen">
      <Header {...headerProps} />
      <Hero {...heroProps} />
      <Features {...featuresProps} />
      <Stats {...statsProps} />
      <Testimonials {...testimonialsProps} />
      <Services {...servicesProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}
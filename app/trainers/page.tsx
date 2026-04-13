import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TeamList from "@/components/TeamList";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Elite Fitness Studio - Meet Our Trainers - Elite Fitness Studio",
  description: "Explore the expertise of our certified trainers dedicated to your fitness success."
};

export default function TrainersPage() {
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
    'primaryCta': 'Book a Session',
    'secondaryCta': 'Learn More',
    'title': 'Meet Our Expert Trainers',
    'tagline': 'Our certified trainers are dedicated to helping you achieve your fitness goals with personalized coaching.'
};
  const teamlistProps = {
    'teamMembers': [
        {
            'name': 'John Doe',
            'specialty': 'Personal Trainer',
            'experience': '5 years',
            'icon': 'Trophy'
        },
        {
            'name': 'Jane Smith',
            'specialty': 'Yoga Instructor',
            'experience': '3 years',
            'icon': 'Star'
        },
        {
            'name': 'Michael Johnson',
            'specialty': 'Nutrition Coach',
            'experience': '7 years',
            'icon': 'Users'
        },
        {
            'name': 'Emily Davis',
            'specialty': 'Group Fitness Leader',
            'experience': '4 years',
            'icon': 'Zap'
        },
        {
            'name': 'David Wilson',
            'specialty': 'Strength Coach',
            'experience': '6 years',
            'icon': 'Rocket'
        }
    ]
};
  const testimonialsProps = {
    'title': 'What Our Clients Say',
    'testimonials': [
        {
            'name': 'Alex Lee',
            'role': 'Business Analyst',
            'feedback': 'Sarah's training methods are effective and motivating!',
            'rating': 5
        },
        {
            'name': 'Kate Wilson',
            'role': 'Project Manager',
            'feedback': 'Mike has helped me understand the importance of nutrition in fitness.',
            'rating': 5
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
      <TeamList {...teamlistProps} />
      <Testimonials {...testimonialsProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}
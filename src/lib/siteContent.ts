export const siteContent = {
  brand: {
    name: 'RAW POWER',
    tagline: 'NO EXCUSES. JUST RESULTS.',
  },
  
  header: {
    nav: [
      { label: 'Why Us', href: '#why' },
      { label: 'Memberships', href: '#pricing' },
      { label: 'Classes', href: '#classes' },
      { label: 'Facility', href: '#facility' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: 'START FREE TRIAL',
  },

  hero: {
    badge: '24/7 ACCESS • NO CONTRACTS',
    headline: 'NO EXCUSES. JUST RESULTS.',
    subtext: 'Train harder. Lift heavier. Get stronger. Raw Power is where serious lifters build real strength—no distractions, no gimmicks, just the best equipment and a community that shows up.',
    cta: 'BOOK YOUR FREE TRIAL',
    phone: '(555) 123-4567',
    phoneLink: 'tel:+15551234567',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Raw Power gym floor with serious lifters training',
  },

  why: {
    heading: 'WHY RAW POWER',
    subheading: 'No fluff. No excuses. Just what works.',
    cards: [
      {
        icon: 'Dumbbell',
        stat: '10K+ LBS',
        title: 'ELITE EQUIPMENT',
        description: "Olympic platforms, competition-grade bars, dumbbells to 150lbs, specialty machines. Everything you need, nothing you don't.",
      },
      {
        icon: 'Users',
        stat: '500+',
        title: 'SERIOUS LIFTERS',
        description: 'Join a community that respects the grind. No egos, no judgment—just people who show up and put in the work.',
      },
      {
        icon: 'TrendingUp',
        stat: '24/7',
        title: 'TRAIN ON YOUR SCHEDULE',
        description: "Early morning? Late night? We're always open. Access the gym whenever your body is ready to perform.",
      },
    ],
  },

  pricing: {
    heading: 'MEMBERSHIPS & PRICING',
    subheading: 'Transparent pricing. No hidden fees. Cancel anytime.',
    plans: [
      {
        name: 'DAY PASS',
        price: '$25',
        period: 'per visit',
        features: [
          'Full facility access',
          'All equipment',
          'Locker room & showers',
          'Valid for one day',
        ],
        cta: 'BUY DAY PASS',
        featured: false,
      },
      {
        name: 'UNLIMITED',
        price: '$79',
        period: 'per month',
        features: [
          '24/7 facility access',
          'All equipment & classes',
          'Guest privileges (2/month)',
          'Locker room & showers',
          'No commitment — cancel anytime',
        ],
        cta: 'START FREE TRIAL',
        featured: true,
      },
      {
        name: 'ANNUAL',
        price: '$799',
        period: 'per year',
        features: [
          'Everything in Unlimited',
          'Save $149/year',
          'Priority class registration',
          'Guest privileges (4/month)',
          'Free Raw Power gear',
        ],
        cta: 'GET ANNUAL',
        featured: false,
      },
    ],
  },

  classes: {
    heading: 'CLASSES & SCHEDULE',
    subheading: 'Drop-in or register ahead. All skill levels welcome.',
    schedule: [
      {
        name: 'POWERLIFTING FUNDAMENTALS',
        times: 'Mon/Wed/Fri • 6:00 AM & 6:00 PM',
        description: 'Master the big three: squat, bench, deadlift. Perfect your form, build a solid base, track your progress.',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'OLYMPIC LIFTING',
        times: 'Tue/Thu • 7:00 AM & 5:30 PM',
        description: 'Learn the snatch and clean & jerk. Explosive power, technical precision, athletic performance.',
        image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'STRONGMAN SATURDAY',
        times: 'Saturday • 9:00 AM',
        description: 'Tire flips, farmer carries, atlas stones. Unconventional training for total-body strength and endurance.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'OPEN GYM',
        times: 'Every day • 24/7',
        description: 'Train on your own schedule. Full access to all equipment, all day, every day.',
        image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },

  facility: {
    heading: 'THE FACILITY',
    subheading: 'Built for serious training. No frills, all results.',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80',
        alt: 'Main lifting floor with Olympic platforms',
      },
      {
        url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80',
        alt: 'Free weight area with dumbbells to 150lbs',
      },
      {
        url: 'https://images.unsplash.com/photo-1623874228601-f4193c7b1818?auto=format&fit=crop&w=1600&q=80',
        alt: 'Squat racks and power cages',
      },
      {
        url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80',
        alt: 'Cardio and conditioning area',
      },
      {
        url: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1600&q=80',
        alt: 'Functional training zone',
      },
      {
        url: 'https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?auto=format&fit=crop&w=1600&q=80',
        alt: 'Clean, modern locker rooms',
      },
    ],
    features: [
      'Olympic lifting platforms',
      'Competition-grade barbells',
      'Dumbbells 5-150 lbs',
      'Power racks & squat stands',
      'Specialty bars (safety squat, hex, cambered)',
      'Hammer Strength machines',
      'Concept2 rowers',
      'Assault bikes',
      'Strongman equipment',
      'Turf area for sleds & carries',
      'Clean locker rooms & showers',
      'Free parking',
    ],
  },

  contact: {
    heading: 'VISIT US',
    subheading: 'Ready to start training? Drop by for a tour or book your free trial online.',
    address: {
      street: '1234 Iron Street',
      city: 'Steel City',
      state: 'CA',
      zip: '90210',
    },
    phone: '(555) 123-4567',
    phoneLink: 'tel:+15551234567',
    email: 'hello@rawpowergym.com',
    emailLink: 'mailto:hello@rawpowergym.com',
    hours: [
      { days: 'Monday - Sunday', time: '24/7 Access' },
      { days: 'Staffed Hours', time: 'Mon-Fri 6 AM - 10 PM' },
      { days: 'Weekend Staffed', time: 'Sat-Sun 8 AM - 8 PM' },
    ],
    formFields: [
      { name: 'name', label: 'Full Name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: false },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ],
    formCta: 'SEND MESSAGE',
    mapUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80',
  },

  footer: {
    tagline: 'Train harder. Get stronger. No excuses.',
    social: [
      { platform: 'Instagram', url: 'https://instagram.com/rawpowergym', icon: 'Instagram' },
      { platform: 'Facebook', url: 'https://facebook.com/rawpowergym', icon: 'Facebook' },
      { platform: 'Twitter', url: 'https://twitter.com/rawpowergym', icon: 'Twitter' },
      { platform: 'YouTube', url: 'https://youtube.com/rawpowergym', icon: 'Youtube' },
    ],
    quickLinks: [
      { label: 'Why Raw Power', href: '#why' },
      { label: 'Memberships', href: '#pricing' },
      { label: 'Classes', href: '#classes' },
      { label: 'Facility Tour', href: '#facility' },
      { label: 'Contact Us', href: '#contact' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Waiver', href: '#' },
    ],
  },
};

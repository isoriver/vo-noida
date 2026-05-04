export const plans = [
  {
    name: 'Mailing Address',
    price: '₹799',
    period: 'year',
    popular: false,
    features: [
      { text: 'Register your new business', included: false },
      { text: 'Update your existing address', included: true },
      { text: 'Use address for GST registration', included: false },
      { text: 'Use for bank account opening', included: true },
      { text: 'Complementary signage', included: false },
      { text: 'Professional communication address', included: true },
      { text: 'Meeting & conference room access', included: false },
      { text: 'Permanent signage', included: false },
      { text: 'GST registration assistance', included: false },
    ],
  },
  {
    name: 'Business Registration',
    price: '₹899',
    period: 'year',
    popular: true,
    features: [
      { text: 'Register your new business', included: true },
      { text: 'Update your existing address', included: true },
      { text: 'Use address for GST registration', included: false },
      { text: 'Use for bank account opening', included: true },
      { text: 'Complementary signage', included: true },
      { text: 'Professional communication address', included: true },
      { text: 'Meeting & conference room access', included: true },
      { text: 'Permanent signage', included: true },
      { text: 'GST registration assistance', included: false },
    ],
  },
  {
    name: 'GST Registration',
    price: '₹899',
    period: 'year',
    popular: false,
    features: [
      { text: 'Register your new business', included: false },
      { text: 'Update your existing address', included: true },
      { text: 'Use address for GST registration', included: true },
      { text: 'Use for bank account opening', included: true },
      { text: 'Complementary signage', included: true },
      { text: 'Professional communication address', included: true },
      { text: 'Meeting & conference room access', included: true },
      { text: 'Permanent signage', included: false },
      { text: 'GST registration assistance', included: true },
    ],
  },
]

export const officeCards = [
  { location: 'HSR Layout, Bangalore', price: '₹625', img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&q=80' },
  { location: 'Indiranagar, Bangalore', price: '₹625', img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&q=80' },
  { location: 'Ganganagar, Bangalore', price: '₹583', img: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=400&q=80' },
  { location: 'HRBR Layout, Bangalore', price: '₹625', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80' },
]

export const services = [
  { icon: '📬', title: 'Mail & Courier Handling', desc: 'Professional handling of all your important correspondence with secure, efficient management.' },
  { icon: '👥', title: 'Meeting Rooms', desc: 'Fully equipped meeting rooms for client meetings, team collaborations and presentations.' },
  { icon: '🎧', title: 'Dedicated Support', desc: 'Expert guidance for a smooth and hassle-free virtual office setup.' },
  { icon: '🏢', title: 'Company Registration', desc: 'A prestigious business address for your company in a prime Bangalore location.' },
  { icon: '📄', title: 'GST Registration', desc: 'Rental agreements, NOCs and utility bills to simplify your GST registration.' },
]

export const reviews = [
  { text: 'I opted for Virtual Office and received my GST registration for Bangalore. The team made the entire process hassle-free. A special shoutout to Amit Panchal for his outstanding support!', name: 'Abhi Raj', company: 'Nexus Exportify', rating: 5, avatar: '/images/reviews_user/Abhiraj.webp' },
  { text: "I've been at Virtual Office in Bangalore for over a year, and it's hands down the best co-working space in Bangalore. Excellent business facilities and vibrant community events.", name: 'Anshika Saxena', company: '', rating: 5, avatar: '/images/reviews_user/Anshika.webp' },
  { text: 'Very impressed with their virtual office service. Setup was easy, the space looks professional, and extras like mail forwarding and meeting rooms are a great touch.', name: 'Shashank Gupta', company: '', rating: 5, avatar: '/images/reviews_user/Shashank.webp' },
  { text: 'Perfect for my meetings! The space is comfortable, conducive to work, and the affordable food and drinks make it even better.', name: 'Manoj Sarkar', company: 'World Home Design', rating: 5, avatar: '/images/reviews_user/Manoj.webp' },
  { text: 'I strongly recommend Virtual Office in Bangalore for your workspace requirements. Excellent range of office spaces and a quick, professional support team.', name: 'Sunita Upadhyay', company: 'Haven Tech', rating: 5, avatar: '/images/reviews_user/Sunita.webp' },
  { text: 'Great experience overall. The virtual office gave my startup the professional address we needed to build credibility with clients.', name: 'Rohit Mehra', company: 'BuildFast Technologies', rating: 5, avatar: '/images/reviews_user/Rohit.webp' },
  { text: 'Excellent service! Quick setup, responsive team, and the GST registration documents were ready within 2 days. Highly recommended.', name: 'Venkatesh Nair', company: '', rating: 5, avatar: '/images/reviews_user/Venkatesh.webp' },
  { text: 'The meeting rooms are well-equipped and always available when I need them. Great value for the price.', name: 'Karthik Rajan', company: 'Rajan Consulting', rating: 4, avatar: '/images/reviews_user/Karthik.webp' },
]

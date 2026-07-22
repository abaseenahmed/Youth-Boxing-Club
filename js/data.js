const programs = [
  {name:"Beginner Boxing", level:"Beginner", duration:"3 Months", schedule:"Mon / Wed / Fri — Evening", desc:"Master the fundamentals: stance, guard, footwork and basic punches in a safe, supportive setting.", benefits:["Builds foundational technique","Improves fitness fast","No experience required"]},
  {name:"Intermediate Boxing", level:"Intermediate", duration:"4 Months", schedule:"Mon–Fri — Evening", desc:"Sharpen combinations, defense and ring movement as you prepare for light sparring.", benefits:["Combination punching","Defensive drills","Controlled sparring"]},
  {name:"Professional Boxing", level:"Advanced", duration:"6 Months", schedule:"Daily — Morning & Evening", desc:"High-intensity training for competitive boxers chasing regional and national titles.", benefits:["Advanced tactics","Fight-camp conditioning","Mentorship from champions"]},
  {name:"Personal Coaching", level:"All Levels", duration:"Flexible", schedule:"By Appointment", desc:"One-on-one sessions tailored to your goals, pace and weaknesses.", benefits:["Fully customized plan","Rapid skill correction","Flexible scheduling"]},
  {name:"Fitness Training", level:"All Levels", duration:"Ongoing", schedule:"Mon / Wed / Fri — Morning", desc:"Boxing-based fitness for anyone who wants the workout without the fight.", benefits:["High calorie burn","No contact required","Fun, high-energy classes"]},
  {name:"Strength & Conditioning", level:"All Levels", duration:"Ongoing", schedule:"Tue / Thu — Evening", desc:"Build the power, explosiveness and core strength that fuels every punch.", benefits:["Increased punch power","Injury prevention","Athletic conditioning"]},
  {name:"Weight Loss", level:"Beginner", duration:"3 Months", schedule:"Mon–Fri — Morning", desc:"A structured plan combining boxing drills and conditioning to burn fat and build habits.", benefits:["Guided nutrition tips","Steady measurable progress","Supportive group setting"]},
  {name:"Competition Preparation", level:"Advanced", duration:"8–12 Weeks", schedule:"Daily — Camp Schedule", desc:"Focused fight-camp training in the weeks leading up to a tournament or bout.", benefits:["Weight-cut guidance","Sparring with feedback","Fight-strategy sessions"]},
];

const coaches = [
  {name:"Gul Khan Achakzai", role:"Head Coach — Professional National Boxer", exp:"10+ Years Experience", medals:"50+ Medals — Gold, Silver & Bronze", note:"Numerous national certificates, professional trainer.", img:"https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=600&auto=format&fit=crop"},
  {name:"Taj Gull Kakar", role:"Professional National Boxer", exp:"10+ Years Experience", medals:"50+ Medals — National Champion", note:"Professional coach with a proven competitive record.", img:"https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=600&auto=format&fit=crop"},
  {name:"Jalaluddin Kakar", role:"Certified Trainer — National Competitor", exp:"10+ Years Experience", medals:"50+ Medals", note:"Certified trainer known for sharp technical coaching.", img:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=600&auto=format&fit=crop"},
];

const galleryItems = [
  {cat:"Training", img:"https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=700&auto=format&fit=crop", alt:"Boxer training on heavy bag"},
  {cat:"Sparring", img:"https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?q=80&w=700&auto=format&fit=crop", alt:"Two boxers sparring"},
  {cat:"Students", img:"https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=700&auto=format&fit=crop", alt:"Student wrapping hands"},
  {cat:"Championships", img:"https://images.unsplash.com/photo-1544717684-1243da23b545?q=80&w=700&auto=format&fit=crop", alt:"Championship boxing event"},
  {cat:"Academy", img:"https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=700&auto=format&fit=crop", alt:"Boxing academy hall"},
  {cat:"Equipment", img:"https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?q=80&w=700&auto=format&fit=crop", alt:"Boxing gloves"},
  {cat:"Events", img:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=700&auto=format&fit=crop", alt:"Boxing event crowd"},
  {cat:"Victory", img:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=700&auto=format&fit=crop", alt:"Boxer celebrating victory"},
  {cat:"Training", img:"https://images.unsplash.com/photo-1509824227185-9c5a01ceba0d?q=80&w=700&auto=format&fit=crop", alt:"Coach guiding student"},
  {cat:"Sparring", img:"https://images.unsplash.com/photo-1594736797933-d0f06ba31c31?q=80&w=700&auto=format&fit=crop", alt:"Sparring session in ring"},
  {cat:"Students", img:"https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=700&auto=format&fit=crop", alt:"Group of students training"},
  {cat:"Equipment", img:"https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=700&auto=format&fit=crop", alt:"Speed bag equipment"},
];

const testimonials = [
  {name:"Bilal Ahmed", role:"University Student", quote:"I joined as a complete beginner and within three months my discipline and fitness completely changed. The coaches actually care about your form.", },
  {name:"Sarmad Raza", role:"Software Engineer", quote:"Best decision I made this year. It's intense, well-structured, and never boring. My stamina has doubled since I started.", },
  {name:"Hamza Tareen", role:"Amateur Boxer", quote:"Coach Gul Khan pushed me to compete regionally for the first time. I medaled in my second tournament thanks to this training.", },
  {name:"Zubair Kakar", role:"Shopkeeper", quote:"I came for weight loss and stayed for the community. Down 12kg in four months and I actually look forward to every session.", },
  {name:"Adnan Sherzai", role:"College Student", quote:"The environment is professional but never intimidating. Perfect for someone who's never boxed before.", },
  {name:"Nasrullah Baig", role:"Fitness Enthusiast", quote:"The strength and conditioning program alone is worth the membership. My overall athleticism has improved massively.", },
  {name:"Yasir Marri", role:"Bank Officer", quote:"After a long day at work, an hour on the bags clears my head completely. This place is my reset button.", },
  {name:"Kashif Domki", role:"Competitive Boxer", quote:"The competition prep program got me fight-ready in eight weeks. Sparring feedback here is more detailed than anywhere else I've trained.", },
];

const faqs = [
  {q:"Do I need any experience to join?", a:"No — the Beginner Boxing program is designed for complete beginners and starts from the fundamentals."},
  {q:"What should I bring to my first session?", a:"Comfortable athletic wear, a water bottle, and a towel. Hand wraps and gloves are available to rent or purchase on site."},
  {q:"Is training only for men?", a:"Yes, Youth Boxing Club currently offers boxing training exclusively for male athletes."},
  {q:"What age groups do you train?", a:"We welcome teenagers, young adults and adult men across all our programs, with training adapted to age and skill level."},
  {q:"Can I switch programs later?", a:"Yes, you can move between programs as your skill level and goals develop — just speak with your coach."},
  {q:"Do you offer trial sessions?", a:"Yes, contact us to arrange a trial session before committing to a membership plan."},
  {q:"Are sessions one-on-one or group?", a:"Most programs are group-based; Personal Coaching offers dedicated one-on-one sessions by appointment."},
  {q:"What safety measures are in place?", a:"All sparring is supervised, equipment is safety-checked regularly, and first aid is available on site at all times."},
  {q:"How do I register for a membership?", a:"Fill out the registration form on this page or contact us directly via phone or WhatsApp to get started."},
  {q:"Do you offer competition preparation?", a:"Yes, our Competition Preparation program is built specifically for fighters preparing for an upcoming tournament or bout."},
];

const timelineData = [
  {year:"2016", title:"The First Ring", text:"Youth Boxing Club opens its doors in Quetta with a single ring and a handful of dedicated students."},
  {year:"2018", title:"First Regional Medals", text:"Our earliest students bring home the academy's first regional tournament medals."},
  {year:"2020", title:"Facility Expansion", text:"A full renovation adds a dedicated strength & conditioning zone and modern locker rooms."},
  {year:"2022", title:"National Recognition", text:"Students represent the academy at national-level competitions for the first time."},
  {year:"2024", title:"150+ Medals Milestone", text:"The academy crosses 150 medals won across all competitive divisions."},
  {year:"2026", title:"500+ Students Strong", text:"Youth Boxing Club now trains over 500 students across eight structured programs."},
];

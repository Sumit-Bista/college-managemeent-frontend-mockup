export const school = {
  name: "Sagarmatha Vidya Sadan",
  short: "Sagarmatha Vidya",
  location: "Jawalakhel, Lalitpur-4, Nepal",
  estd: "Estd. 2055 B.S. (1998 A.D.)",
  nebCode: "NEB Code 4210",
  phone: "01-5524180",
  phoneAlt: "+977-1-5524181",
  email: "info@sagarmathavidya.edu.np",
  hours: "6:30 AM – 5:00 PM",
  principal: "Hari Prasad Adhikari",
};

export const photos = {
  campus: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1280&q=80",
  classroom: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1280&q=80",
  students: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1280&q=80",
  library: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1280&q=80",
  scienceLab: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1280&q=80",
  books: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1280&q=80",
  graduation: "https://images.unsplash.com/photo-1552611454-c2e723087704?auto=format&fit=crop&w=1280&q=80",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Notices", href: "#notices" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { num: 28, suffix: "+", label: "Academic Heritage Since 2055 B.S." },
  { num: 1250, suffix: "+", label: "Students (Playgroup to +2)" },
  { num: 82, suffix: "+", label: "Dedicated Faculty & Staff" },
  { num: 100, suffix: "%", label: "Consistent SEE Track Record" },
];

export const pillars = [
  {
    title: "Montessori Pre-Primary",
    desc: "Play-way early childhood learning tailored for curious young minds.",
  },
  {
    title: "Dedicated Faculty",
    desc: "82+ experienced subject teachers guiding every learner personally.",
  },
  {
    title: "Moral Values & Discipline",
    desc: "Rooted in Nepali culture, respect, honesty, and civic responsibility.",
  },
  {
    title: "Practical Science & ECA",
    desc: "Hands-on laboratory learning paired with sports, music, and clubs.",
  },
];

export const heroTaglines = [
  "Playgroup to Grade 12 (NEB 4210)",
  "28+ Years of Academic Trust in Lalitpur",
  "100% SEE Pass Track Record",
];

export const tickerItems = [
  "Admission Open 2083 B.S. (PG – Grade 11)",
  "Merit & Need-Based छात्रवृत्ति Forms Open at Jawalakhel Office",
  "+2 Science, Management, Humanities & Education (NEB Code 4210)",
  "Sun–Fri 6:30 AM – 5:00 PM • Call 01-5524180",
];

export const levels = [
  {
    step: "01",
    shortLabel: "Pre-Primary",
    tag: "Playgroup – UKG",
    title: "Pre-Primary (Montessori)",
    schedule: "9:30 AM – 3:00 PM (Sun–Fri)",
    photo: photos.books,
    photoAlt: "Montessori and junior primary learning materials at Sagarmatha Vidya Sadan",
    desc: "Integrated Montessori and play-way method focused on phonics, numeracy, fine motor skills, and joyful classroom habits.",
    subjects: [
      "Montessori Sensorial & Practical Life",
      "English Phonics & Storytelling",
      "नेपाली बालगीत र अक्षर अभ्यास",
      "Early Numeracy, Music & Art Craft",
    ],
    highlights:
      "Dedicated Montessori-trained teachers, safe supervised play yard, daily hygiene habits, and individual parent progress updates.",
  },
  {
    step: "02",
    shortLabel: "Grades 1–10",
    tag: "Grades 1 – 10",
    title: "Basic & Secondary (SEE)",
    schedule: "9:30 AM – 4:00 PM (SEE Coaching Extended)",
    photo: photos.classroom,
    photoAlt: "Students engaged in classroom instruction at Sagarmatha Vidya Sadan",
    desc: "Structured CDC curriculum with strong foundations in Mathematics, Science, English, Nepali, and Computer studies.",
    subjects: [
      "Compulsory & Optional Mathematics",
      "General Science & Lab Practicals",
      "English, नेपाली & Social Studies",
      "Computer Science & Project Work",
    ],
    highlights:
      "Regular terminal evaluations, focused SEE preparation from Grade 9, and weekly ECA clubs across sports, debate, and music.",
  },
  {
    step: "03",
    shortLabel: "+2 Streams",
    tag: "Grades 11 – 12",
    title: "Higher Secondary (+2 NEB)",
    schedule: "6:30 AM – 11:45 AM (Morning Shift)",
    photo: photos.students,
    photoAlt: "+2 Higher Secondary students collaborating on campus",
    desc: "Four specialized NEB streams (Code 4210) with dedicated laboratories, board exam preparation, and career counseling.",
    subjects: [
      "NEB Science, Management, Humanities & Education",
      "Dedicated Physics, Chemistry, Biology & CS Labs",
      "Compulsory English, नेपाली & Life Skills",
      "Mock Board Series & Entrance Orientation",
    ],
    highlights:
      "Experienced +2 faculty, SEE merit-based scholarship track, and academic guidance for university and technical entrances.",
  },
];

export const streams = [
  {
    name: "Science",
    photo: photos.scienceLab,
    photoAlt: "Science laboratory practicals at Sagarmatha Vidya Sadan",
    desc: "Rigorous practical and theoretical preparation for engineering, medicine, pure sciences, and computing.",
    subjects: ["Physics", "Chemistry", "Biology / Computer Science", "Mathematics", "Compulsory English & Nepali"],
    pathway: "MBBS, Engineering, BSc CSIT, Pharmacy & Applied Sciences",
    icon: "beaker",
  },
  {
    name: "Management",
    photo: photos.students,
    photoAlt: "+2 Management students working on case studies",
    desc: "Foundational training in accounting, finance, economics, and business operations with practical IT exposure.",
    subjects: ["Accountancy", "Economics", "Business Studies", "Computer Science / Hotel Mgmt", "English & Nepali"],
    pathway: "BBA, BBS, Chartered Accountancy (CA), Banking & Hospitality",
    icon: "desktop",
  },
  {
    name: "Humanities",
    photo: photos.library,
    photoAlt: "School reference library and Humanities study hall",
    desc: "Critical inquiry into society, communication, rural development, and languages for public leadership.",
    subjects: ["Sociology", "Mass Communication", "Rural Development", "Major English / Nepali", "Social Studies"],
    pathway: "BA, Journalism, Social Work, Law & Civil Service (Lok Sewa)",
    icon: "book",
  },
  {
    name: "Education",
    photo: photos.classroom,
    photoAlt: "Education faculty classroom and mentorship session",
    desc: "Child psychology, curriculum pedagogy, and classroom practice tailored for aspiring educators.",
    subjects: ["Foundations of Education", "Instructional Pedagogy", "Child Psychology", "Nepali / English Education"],
    pathway: "B.Ed, School Teaching, Curriculum Design & Educational Leadership",
    icon: "cap",
  },
] as const;

export const notices = [
  {
    date: "2083-08-26 B.S.",
    tag: "Exam",
    title: "Second Terminal Exam Result Day & PTM",
    desc: "Parents and guardians are requested to collect progress reports between 9:00 AM and 1:00 PM.",
  },
  {
    date: "2083-08-22 B.S.",
    tag: "Scholarship",
    title: "Merit & Need-Based छात्रवृत्ति Application 2083",
    desc: "SEE distinction holders and deserving students may submit scholarship forms at the Jawalakhel office.",
  },
  {
    date: "2083-08-18 B.S.",
    tag: "Admission",
    title: "Admission Open 2083 B.S. (PG – Grade 11)",
    desc: "Entrance inquiry forms are available at school reception Sunday to Friday, 6:30 AM – 5:00 PM.",
  },
  {
    date: "2083-08-12 B.S.",
    tag: "Admission",
    title: "Montessori PG–UKG Observation & Interaction Hours",
    desc: "Families visiting Jawalakhel may schedule a guided Montessori classroom tour.",
  },
  {
    date: "2083-09-15 B.S.",
    tag: "Holiday",
    title: "Tamu Lhosar — विद्यालय विदा",
    desc: "School remains closed on Poush 15 for Tamu Lhosar. Regular classes resume the next day.",
  },
];

export const events = [
  {
    bs: "Poush 12",
    ad: "Dec 27",
    title: "Parents' Day & Academic Exhibition",
    place: "Main Courtyard & Prithvi Hall",
  },
  {
    bs: "Magh 08",
    ad: "Jan 22",
    title: "Annual Sports Meet 2083",
    place: "School Ground, Jawalakhel",
  },
  {
    bs: "Falgun 14",
    ad: "Feb 26",
    title: "Science & Computer Exhibition",
    place: "Science Wing & Lab Block",
  },
  {
    bs: "Jestha 22",
    ad: "Jun 05",
    title: "World Environment Day Plantation",
    place: "Lalitpur-4 Community Drive",
  },
];

export const facilities = [
  {
    step: "01",
    tag: "Science & CS Labs",
    title: "Physics, Chemistry & Computer Laboratories",
    photo: photos.scienceLab,
    photoAlt: "Science laboratory equipment and practical station",
    pos: "object-center",
    desc: "Dedicated practical labs for Physics, Chemistry, Biology, and networked Computer Science across Grades 8–12.",
  },
  {
    step: "02",
    tag: "Library & AV Rooms",
    title: "Reading Archive & Prithvi Hall",
    photo: photos.library,
    photoAlt: "Sagarmatha Vidya Sadan reading library and study hall",
    pos: "object-center",
    desc: "Curated Nepali and NEB reference library paired with audio-visual classrooms and Prithvi Hall seminar room.",
  },
  {
    step: "03",
    tag: "Classroom Learning",
    title: "Interactive Smart Classrooms",
    photo: photos.classroom,
    photoAlt: "Teacher guiding students inside a bright classroom",
    pos: "object-center",
    desc: "Well-lit, ventilated classrooms designed for focused instruction, group projects, and mentoring.",
  },
  {
    step: "04",
    tag: "Peer Collaboration",
    title: "Academic Clubs & Debate Society",
    photo: photos.students,
    photoAlt: "Students collaborating on academic projects",
    pos: "object-center",
    desc: "Student-led clubs spanning science, literature, Nepali folk culture, and public speaking in Lalitpur.",
  },
  {
    step: "05",
    tag: "Campus Infrastructure",
    title: "Safe Campus & Supervised Learning Spaces",
    photo: photos.campus,
    photoAlt: "Modern classroom wing at Sagarmatha Vidya Sadan",
    pos: "object-center",
    desc: "Scheduled school buses serving Lalitpur and Kathmandu alongside safe, structured campus facilities.",
  },
  {
    step: "06",
    tag: "Graduating Batches",
    title: "SEE & +2 Alumni Mentorship",
    photo: photos.graduation,
    photoAlt: "Graduating students celebrating academic milestones",
    pos: "object-center",
    desc: "Career counseling, university preparation, and alumni mentorship guiding students beyond Grade 12.",
  },
] as const;

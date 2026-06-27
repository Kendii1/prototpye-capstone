const APP_NAME = "BabyBook+";

const DEMO_USERS = [
  { id: "parent", password: "parent123", role: "parent", name: "Jane 1st Dela Cruz" },
  { id: "doctor", password: "doctor123", role: "doctor", name: "Dr. Angela Santos" },
];

const PATIENT = {
  name: "Jane Dela Cruz",
  id: "P-2026-0158",
  status: "Active",
  age: "2 Years 4 Months",
  sex: "Female",
  dob: "March 15, 2024",
  bloodType: "O+",
  guardian: "Jane 1st Dela Cruz",
  phone: "+63 912 345 6789",
  avatar: "assets/avatar-baby.svg",
  height: "89 cm",
  weight: "12.5 kg",
  heartRate: "102 bpm",
  immunizations: "12/12",
  temperature: "36.7°C",
  bmiStatus: "Normal",
  notes:
    "Patient demonstrates healthy growth and development. Physical examination normal. Continue balanced nutrition and routine...",
  lastVisit: "June 5, 2026",
  nextCheckup: {
    date: "December 10, 2026",
    location: "Children's Medical Center",
    doctor: "Dr. Angela Santos",
  },
};

const PATIENTS_LIST = [
  {
    name: "Jane Dela Cruz",
    id: "P-2026-0158",
    lastVisit: "Jun 5, 2026",
    status: "Active",
    avatar: "assets/avatar-baby.svg",
  },
  {
    name: "Miguel Santos",
    id: "P-2026-0142",
    lastVisit: "May 28, 2026",
    status: "Active",
    avatar: "assets/avatar-baby.svg",
  },
  {
    name: "Sofia Reyes",
    id: "P-2026-0131",
    lastVisit: "May 15, 2026",
    status: "Active",
    avatar: "assets/avatar-baby.svg",
  },
  {
    name: "Lucas Tan",
    id: "P-2026-0118",
    lastVisit: "Apr 30, 2026",
    status: "Follow-up",
    avatar: "assets/avatar-baby.svg",
  },
  {
    name: "Emma Garcia",
    id: "P-2026-0105",
    lastVisit: "Apr 12, 2026",
    status: "Active",
    avatar: "assets/avatar-baby.svg",
  },
];

const MEDICAL_HISTORY = [
  {
    date: "June 5, 2026",
    title: "Routine Checkup",
    description: "Physical exam normal. Growth within expected range. Continue current diet.",
    tag: "Consultation",
  },
  {
    date: "March 10, 2026",
    title: "MMR Vaccination",
    description: "Measles, Mumps, Rubella vaccine administered. No adverse reactions observed.",
    tag: "Immunization",
  },
  {
    date: "December 8, 2025",
    title: "Well-Baby Visit",
    description: "Height and weight tracking on schedule. Parent counseling on nutrition provided.",
    tag: "Consultation",
  },
  {
    date: "September 14, 2025",
    title: "DTaP Booster",
    description: "Diphtheria, Tetanus, Pertussis booster completed successfully.",
    tag: "Immunization",
  },
  {
    date: "June 2, 2025",
    title: "Initial Pediatric Assessment",
    description: "Baseline vitals recorded. Development milestones age-appropriate.",
    tag: "Consultation",
  },
];

const TIME_SLOTS = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

const MILESTONES = [
  { title: "First Smile", age: "6–8 weeks", date: "May 2, 2024", done: true },
  { title: "Rolls Over", age: "4–6 months", date: "August 18, 2024", done: true },
  { title: "Sits Without Support", age: "6–8 months", date: "November 5, 2024", done: true },
  { title: "First Word", age: "10–14 months", date: "January 20, 2026", done: true },
  { title: "Walks Independently", age: "12–15 months", date: null, done: false },
  { title: "Uses Spoon", age: "15–18 months", date: null, done: false },
];

const MEMORIES = [
  { title: "Coming Home", date: "March 18, 2024", caption: "First day home from the hospital.", color: "#cce9f8" },
  { title: "First Bath", date: "March 22, 2024", caption: "Splashing and giggles!", color: "#fde68a" },
  { title: "1st Birthday", date: "March 15, 2025", caption: "Cake smash celebration.", color: "#fbcfe8" },
  { title: "Park Day", date: "May 10, 2026", caption: "First time on the swing.", color: "#bbf7d0" },
  { title: "Family Trip", date: "April 2, 2026", caption: "Beach outing with lolo & lola.", color: "#ddd6fe" },
  { title: "Playdate", date: "June 1, 2026", caption: "Met baby Sofia for the first time.", color: "#fed7aa" },
];

const IMMUNIZATIONS = [
  { name: "Hepatitis B (Birth)", date: "March 15, 2024", status: "done" },
  { name: "DTaP (1st dose)", date: "May 20, 2024", status: "done" },
  { name: "IPV (1st dose)", date: "May 20, 2024", status: "done" },
  { name: "Hib (1st dose)", date: "May 20, 2024", status: "done" },
  { name: "PCV (1st dose)", date: "May 20, 2024", status: "done" },
  { name: "Rotavirus (1st dose)", date: "May 20, 2024", status: "done" },
  { name: "MMR (1st dose)", date: "March 10, 2026", status: "done" },
  { name: "Varicella (1st dose)", date: "March 10, 2026", status: "done" },
  { name: "Hepatitis A (1st dose)", date: "December 10, 2026", status: "upcoming" },
  { name: "Influenza (Annual)", date: "October 2026", status: "upcoming" },
];

const GROWTH_LOG = [
  { date: "March 15, 2024", age: "Birth", height: "49 cm", weight: "3.2 kg", head: "34 cm" },
  { date: "June 12, 2024", age: "3 mo", height: "60 cm", weight: "5.8 kg", head: "40 cm" },
  { date: "December 8, 2025", age: "21 mo", height: "82 cm", weight: "11.2 kg", head: "46 cm" },
  { date: "June 5, 2026", age: "27 mo", height: "89 cm", weight: "12.5 kg", head: "47 cm" },
];

const FEEDING_LOG = [
  { time: "6:30 AM", type: "Breast milk", amount: "120 ml", note: "Before nap" },
  { time: "9:00 AM", type: "Solid — Oatmeal", amount: "½ bowl", note: "With banana" },
  { time: "12:00 PM", type: "Breast milk", amount: "150 ml", note: "" },
  { time: "3:30 PM", type: "Snack — Yogurt", amount: "80 g", note: "" },
  { time: "6:00 PM", type: "Solid — Rice & veggies", amount: "1 bowl", note: "Finished all" },
];

const SLEEP_LOG = [
  { period: "Night sleep", duration: "10h 20m", note: "9:00 PM – 7:20 AM" },
  { period: "Morning nap", duration: "1h 30m", note: "10:00 AM – 11:30 AM" },
  { period: "Afternoon nap", duration: "2h 00m", note: "1:00 PM – 3:00 PM" },
];

const REMINDERS = [
  { title: "Next Checkup", date: "Dec 10, 2026", type: "appointment", urgent: false },
  { title: "Hepatitis A Vaccine", date: "Dec 10, 2026", type: "vaccine", urgent: true },
  { title: "Walks Independently", date: "Track milestone", type: "milestone", urgent: false },
  { title: "Influenza Vaccine", date: "Oct 2026", type: "vaccine", urgent: false },
  { title: "Monthly weigh-in", date: "Jul 5, 2026", type: "growth", urgent: false },
];

const QUICK_LINKS = [
  { href: "growth.html", label: "Growth Log", icon: "📏" },
  { href: "immunizations.html", label: "Vaccines", icon: "💉" },
  { href: "feeding.html", label: "Feeding", icon: "🍼" },
  { href: "appointments.html", label: "Book Visit", icon: "📅" },
  { href: "history.html", label: "History", icon: "📋" },
  { href: "reminders.html", label: "Reminders", icon: "🔔" },
  { href: "patients.html", label: "Patients", icon: "👶", role: "doctor" },
  { href: "milestones.html", label: "Milestones", icon: "⭐" },
];

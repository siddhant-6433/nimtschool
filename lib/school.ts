/**
 * The school's facts, in one place. Each one comes from a school or CBSE paper;
 * the source is noted so that whoever changes a line knows what it rests on.
 */
export const SCHOOL = {
  name: "NIMT Beacon School",
  cbseName: "NIMT B School, Avantika", // name on the CBSE affiliation letters
  motto: "Learners for life",
  session: "2027-28",
  phone: "+91 95999 31443",
  phoneHref: "tel:+919599931443",
  whatsapp:
    "https://wa.me/919599931443?text=Hello%20NIMT%20Beacon%20School%20Admissions",
  apply: "https://uni.nimt.ac.in/apply/beacon", // UniOS application form
  email: "nsae@nimt.ac.in",
  // PIN code from the CBSE affiliation letters and the school's own invoices.
  address:
    "Avantika Extension Road, Ansal’s Avantika Part II, Ghaziabad, Uttar Pradesh 201010",
  landmark: "Near Mehroli railway station, opposite Govindpuram",
  mapLink:
    "https://www.google.com/maps/place/NIMT+School/@28.6759172,77.4858839,17z/data=!4m6!3m5!1s0x390cf23c33895dd5:0xdd7935e9b376c294!8m2!3d28.6759172!4d77.4884642!16s%2Fg%2F113hfc4sb",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.378772391219!2d77.4858839!3d28.6759172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf23c33895dd5%3A0xdd7935e9b376c294!2sNIMT%20School!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  parentLogin: "https://uni.nimt.ac.in/students",
  affiliationNo: "2131310", // CBSE affiliation letters
  schoolCode: "60589", // CBSE affiliation letters
  affiliationPeriod: "1 April 2023 to 31 March 2028", // CBSE letter, May 2023
  facebook: "https://www.facebook.com/nimtschoolgzb",
  instagram: "https://www.instagram.com/nimtschool",
  youtube: "https://www.youtube.com/@nimtschool",
} as const;

export const SITE_URL = "https://school.nimt.ac.in";

/** Class names as UniOS spells them, so counsellors read the same words. */
export const CLASSES = [
  "Pre-Nursery",
  "Nursery",
  "KG",
  "Grade I",
  "Grade II",
  "Grade III",
  "Grade IV",
  "Grade V",
  "Grade VI",
  "Grade VII",
  "Grade VIII",
  "Grade IX",
  "Grade X",
  "Grade XI",
  "Grade XII",
] as const;

/** "Grade I" as parents say it: "Class 1". */
export const classLabel = (name: string) => {
  const at = CLASSES.indexOf(name as (typeof CLASSES)[number]);
  return at < 3 ? name : `Class ${at - 2}`;
};

export const whatsappLink = (text: string) =>
  `https://wa.me/919599931443?text=${encodeURIComponent(text)}`;

export const PROGRAMMES = ["Day school", "Day boarding", "Boarding"] as const;

export const NAV = [
  {
    name: "School options",
    items: [
      { name: "Day school", href: "/day-school" },
      { name: "Day boarding", href: "/day-boarding" },
      { name: "Boarding", href: "/full-boarding" },
    ],
  },
  { name: "Academics", href: "/academics" },
  {
    name: "Campus",
    items: [
      { name: "Around the campus", href: "/campus" },
      { name: "Laboratories", href: "/laboratories" },
      { name: "Library", href: "/library" },
      { name: "Sports", href: "/sports" },
      { name: "Gallery", href: "/gallery" },
    ],
  },
  {
    name: "About",
    items: [
      { name: "Our story", href: "/our-story" },
      { name: "Leadership", href: "/leadership" },
      { name: "Vision and mission", href: "/vision-mission" },
      { name: "Achievements", href: "/achievements" },
    ],
  },
  {
    name: "For parents",
    items: [
      { name: "Questions parents ask", href: "/faq" },
      { name: "Care and safety", href: "/care-and-safety" },
      {
        name: "Choosing a CBSE school",
        href: "/guides/cbse-schools-in-ghaziabad",
      },
      { name: "CBSE or ICSE", href: "/guides/cbse-or-icse" },
      { name: "Day school or boarding", href: "/guides/day-school-or-boarding" },
      { name: "School visit checklist", href: "/guides/school-visit-checklist" },
      { name: "All articles", href: "/blogs" },
    ],
  },
  { name: "Admissions", href: "/admissions" },
  { name: "Contact", href: "/contact" },
] as const;

export const ADMISSION_STEPS = [
  {
    title: "Send an enquiry",
    text: "Fill in the form, call or WhatsApp. Tell us your child’s class and whether you want day school, day boarding or boarding.",
  },
  {
    title: "Visit the campus",
    text: "See the classrooms, laboratories, library and playground with your child. If you are looking at boarding, ask to see the hostel too.",
  },
  {
    title: "Meet the teachers",
    text: "Your child has a simple interaction or a short assessment, depending on the class.",
  },
  {
    title: "Confirm the seat",
    text: "Hand in the documents and complete the fee formalities with the admissions office.",
  },
];

export const DOCUMENTS = [
  "Birth certificate",
  "Passport size photographs of the child and parents",
  "Transfer certificate from the last school",
  "Last report card",
  "Aadhaar card copies of the child and parents",
  "Address proof",
  "Medical information, such as immunisation record and blood group",
];

export const STAGES = [
  {
    classes: "Pre-Nursery to KG",
    name: "Early years",
    text: "Stories, songs, play and first friendships. Children meet colours, shapes, sounds and counting with their hands before they meet them on paper.",
  },
  {
    classes: "Classes 1 to 5",
    name: "Primary",
    text: "Strong foundations in English, mathematics, science and social studies, with room for art, craft and questions.",
  },
  {
    classes: "Classes 6 to 8",
    name: "Middle",
    text: "Ideas get tested. Students work through projects and experiments and begin to use the laboratories and computers in earnest.",
  },
  {
    classes: "Classes 9 and 10",
    name: "Secondary",
    text: "Focused preparation for the CBSE Class 10 board examination, with practice in writing timed answers.",
  },
  {
    classes: "Classes 11 and 12",
    name: "Senior secondary",
    text: "Students choose Science, Commerce or Humanities and prepare for the CBSE Class 12 board examination.",
  },
];

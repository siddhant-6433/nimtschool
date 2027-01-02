import { AGE_DATE } from "@/lib/ages";
import { SCHOOL } from "@/lib/school";
import { VISIT_HOURS } from "@/lib/visit";

export const TOPICS = [
  "Joining",
  "Learning",
  "The school day",
  "Boarding",
  "Fees and transport",
] as const;

export interface Question {
  topic: (typeof TOPICS)[number];
  q: string;
  a: string;
  /** Shown in the short list on the home page. */
  home?: boolean;
}

export const QUESTIONS: Question[] = [
  {
    topic: "Joining",
    home: true,
    q: "Which classes can my child join?",
    a: "The school runs from Pre-Nursery to Class 12. Seats differ from class to class, so ask the admissions office about yours.",
  },
  {
    topic: "Joining",
    q: "How old should my child be?",
    a: `We count age on ${AGE_DATE}. Pre-Nursery starts at two and a half, Nursery at 3, KG at 4 and Class 1 at 6, then one year for each class. We settle the class with you when we meet.`,
  },
  {
    topic: "Joining",
    home: true,
    q: "Is there an entrance test?",
    a: "Younger children have a simple interaction with a teacher. Older students may have a short assessment, so that we know where to begin with them.",
  },
  {
    topic: "Joining",
    q: "When can we visit?",
    a: `${VISIT_HOURS}. Choose a day and an hour in the visit form and the admissions office will call to confirm. Bring your child with you.`,
  },
  {
    topic: "Joining",
    q: "Which papers do we need?",
    a: "Birth certificate, photographs, Aadhaar copies, address proof, the last report card, a transfer certificate and your child’s medical information. You do not need any of them for a visit.",
  },
  {
    topic: "Joining",
    q: "Can my child move here in Class 10 or Class 12?",
    a: "CBSE allows a change of school in these two classes only in certain cases, such as a family moving to a new city. Call the admissions office first and we will tell you what CBSE asks for.",
  },
  {
    topic: "Learning",
    home: true,
    q: "Which board does the school follow?",
    a: `The Central Board of Secondary Education (CBSE). Our affiliation number is ${SCHOOL.affiliationNo}, and we are affiliated up to Class 12.`,
  },
  {
    topic: "Learning",
    q: "Which subjects can students take in Class 11?",
    a: "Students choose Science, Commerce or Humanities. Talk to us about the subjects open in each stream before you decide.",
  },
  {
    topic: "Learning",
    q: "Which laboratories does the school have?",
    a: "Physics, chemistry, biology, mathematics and computers each have a laboratory of their own.",
  },
  {
    topic: "Learning",
    q: "Is there a library?",
    a: "Yes, with more than 3,000 books and long tables to read at.",
  },
  {
    topic: "The school day",
    q: "What are the school timings?",
    a: "The day starts at 8:30 in the morning. Day school children go home in the afternoon, and day boarders stay until 5 PM. The office will give you the exact finishing time for your child’s class.",
  },
  {
    topic: "The school day",
    q: "What happens in day boarding?",
    a: "After lessons your child has lunch at school, finishes homework in supervised study and has time to play. They go home at 5 PM with the day’s work done.",
  },
  {
    topic: "The school day",
    q: "Where do children play?",
    a: "There are lawns, a playground with slides, swings and a climbing frame, and marked running lanes beside the building.",
  },
  {
    topic: "Boarding",
    q: "What is a boarder’s day like?",
    a: "Boarders wake at 6, exercise, have breakfast and take the school bus to class. After lunch there is supervised study, then games, evening study, dinner and reading. Lights are off by 10.",
  },
  {
    topic: "Boarding",
    q: "What are the rooms like?",
    a: "Each child has a bed and a side cupboard. You can choose an air-conditioned or a non-AC room.",
  },
  {
    topic: "Boarding",
    q: "Can we see the hostel first?",
    a: "Please do. See a room and the dining area with your child, and meet the people who look after the boarders.",
  },
  {
    topic: "Boarding",
    q: "Is my child ready to board?",
    a: "We talk about it with both of you. Much depends on your child’s age, how they feel about living away and whether they have spent nights away before. If it is too soon, day boarding is a good first step.",
  },
  {
    topic: "Fees and transport",
    home: true,
    q: "How do I get the fees?",
    a: "Press “Fee sheet” at the bottom of any page, leave your number and download the 2027-28 sheet. It lists school, transport, day boarding and boarding fees.",
  },
  {
    topic: "Fees and transport",
    q: "When are fees paid?",
    a: "Every quarter, by 10 April, 10 July, 10 October and 10 January. There is a waiver if you pay for the whole year at once.",
  },
  {
    topic: "Fees and transport",
    q: "Do brothers and sisters get a concession?",
    a: "Yes, there are sibling waivers. The fee sheet explains them.",
  },
  {
    topic: "Fees and transport",
    q: "What is not included in the school fee?",
    a: "Uniform, books, trips, outside examinations and optional paid programmes are separate, and so are CBSE’s own fees in Classes 9 to 12. Transport, day boarding and boarding are added for families who choose them.",
  },
  {
    topic: "Fees and transport",
    home: true,
    q: "Is there a school bus?",
    a: "Yes. The fee depends on how far you live from the school: up to 5 km, 5 to 10 km, or more than 10 km. Ask the office whether a route passes your home.",
  },
];

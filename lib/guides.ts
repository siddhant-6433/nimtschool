import { DAY_BOARDING_END, LESSONS_END, START } from "@/lib/day";
import { SCHOOL } from "@/lib/school";

/** Long-form guides. Outside facts were checked on the date given. */
export interface GuideBlock {
  p?: string;
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  link?: { name: string; href: string };
}
export interface Guide {
  slug: string;
  nav: string;
  title: string;
  text: string;
  photo: string;
  alt: string;
  checked: string;
  sections: { h: string; b: GuideBlock[] }[];
  faqs: { q: string; a: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "cbse-schools-in-ghaziabad",
    nav: "Choosing a CBSE school",
    title: "How to choose a CBSE school in Ghaziabad",
    text: "Check the affiliation yourself, compare the things that matter every day, and know what to ask before you pay.",
    photo: "campus-view",
    alt: "The school lawn, trees and red brick building seen from above",
    checked: "2027-01-02",
    sections: [
      {
        h: "Check the affiliation first",
        b: [
          {
            p: "Every CBSE school has an affiliation number. It takes two minutes to look it up, and it is the one check that no brochure can do for you.",
          },
          {
            list: [
              "Ask the school for its affiliation number and school code.",
              "Find the school on CBSE’s own list and match the name and the address.",
              "See whether it is affiliated to secondary level, which is Class 10, or senior secondary, which is Class 12.",
              "See when the present affiliation ends.",
            ],
          },
          {
            link: {
              name: "Open CBSE’s list of affiliated schools",
              href: "https://saras.cbse.gov.in/SARAS/Home/Category_Wise",
            },
          },
          {
            p: `Ours is ${SCHOOL.affiliationNo}, with school code ${SCHOOL.schoolCode}. CBSE lists us as ${SCHOOL.cbseName}, and we are affiliated up to Class 12 for ${SCHOOL.affiliationPeriod}.`,
          },
        ],
      },
      {
        h: "Read the public disclosure page",
        b: [
          {
            p: "CBSE asks every school to publish a mandatory public disclosure page on its website, with its papers, fees, results, staff and buildings. Read it before you visit and take your questions with you.",
          },
        ],
      },
      {
        h: "Think about the journey",
        b: [
          {
            p: "Your child will make this trip more than 400 times a year, counting both ways. Drive it once at school time, not on a Sunday. Ask where the bus stops, how long your child would sit on it and who is on board.",
          },
          {
            p: "From Avantika, Govindpuram, Shastri Nagar or Chiranjeev Vihar, our gate is close by. If you live further out, ask us which routes run near you.",
          },
        ],
      },
      {
        h: "Look at an ordinary day",
        b: [
          {
            list: [
              "Notebooks: has someone read them, and written something useful?",
              "Laboratories: are the benches set up for children to use?",
              "Library: when does each class go, and can books go home?",
              "Play: how long is the break, and where do the small ones go?",
              "Teachers: how long have they stayed?",
            ],
          },
        ],
      },
      {
        h: "Compare the whole fee",
        b: [
          {
            p: "Put the same things in each column: registration, admission, the monthly fee for a full year, transport for your distance, uniform, books, trips and exams. Ask which amounts you get back if you leave, and by how much fees rose last year.",
          },
        ],
      },
      {
        h: "Think three years ahead",
        b: [
          {
            p: "A school that stops at Class 8 or Class 10 means another search and another set of admission fees. If you hope to stay, check that the school runs to Class 12 and teaches the stream your child may want.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is NIMT Beacon School affiliated to CBSE?",
        a: `Yes, up to Class 12. Our affiliation number is ${SCHOOL.affiliationNo} and our school code is ${SCHOOL.schoolCode}.`,
      },
      {
        q: "When should we start looking?",
        a: "For a session that begins in April, start in the winter before. You can visit while classes are running, and there is time to compare.",
      },
    ],
  },
  {
    slug: "cbse-or-icse",
    nav: "CBSE or ICSE",
    title: "CBSE or ICSE: which suits your child?",
    text: "The two boards side by side for Class 10, and the questions that settle it for most families.",
    photo: "biology-lab",
    alt: "Benches, sinks and models in the biology laboratory",
    checked: "2027-01-02",
    sections: [
      {
        h: "The short answer",
        b: [
          {
            p: "Both are sound. CBSE is a national board with schools in every state, and its books are the NCERT books that JEE Main and NEET lean on. ICSE has more papers and more English. The school you can see and trust matters more than the name of the board.",
          },
        ],
      },
      {
        h: "Side by side",
        b: [
          {
            table: {
              head: ["", "CBSE, Class 10", "ICSE, Class 10"],
              rows: [
                [
                  "Run by",
                  "The Central Board of Secondary Education, a national board under the Government of India",
                  "The Council for the Indian School Certificate Examinations, a private board",
                ],
                ["Language", "English or Hindi medium", "English medium only"],
                [
                  "Science",
                  "One paper",
                  "Three papers: physics, chemistry and biology",
                ],
                [
                  "English",
                  "One paper",
                  "Two papers: language and literature",
                ],
                [
                  "Marks from school",
                  "20 in each main subject",
                  "20 in most subjects, and half in the third group",
                ],
                [
                  "Class 12",
                  "All India Senior School Certificate Examination",
                  "Indian School Certificate (ISC)",
                ],
              ],
            },
          },
        ],
      },
      {
        h: "CBSE now has two Class 10 exams",
        b: [
          {
            p: "Since 2026 CBSE has held the Class 10 examination twice in a year. Everyone must sit the first. Students who pass can take the second to improve in up to three subjects.",
          },
        ],
      },
      {
        h: "CBSE often suits your child if",
        b: [
          {
            list: [
              "Your family may move, since CBSE schools are easier to find in a new city.",
              "Engineering or medicine is on your child’s mind, and you want school and entrance books to match.",
              "Your child does better with fewer, broader papers.",
            ],
          },
        ],
      },
      {
        h: "ICSE often suits your child if",
        b: [
          {
            list: [
              "They read a great deal and enjoy literature.",
              "They like each science taught and examined on its own.",
              "You expect to stay near the same school up to Class 10.",
            ],
          },
        ],
      },
      {
        h: "Changing boards",
        b: [
          {
            p: "The easiest years to change are before Class 9, because Classes 9 and 10 run as one course. If you are moving from ICSE to us, bring the last report card and notebooks. We will look at them with you and see where your child stands.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Which board does NIMT Beacon School follow?",
        a: "CBSE, from Pre-Nursery to Class 12.",
      },
      {
        q: "Is ICSE harder than CBSE?",
        a: "ICSE has more papers in science, English and the humanities, so there is more to prepare. CBSE papers ask students to use what they know in new situations. Which one feels harder depends on the child.",
      },
    ],
  },
  {
    slug: "day-school-or-boarding",
    nav: "Day school or boarding",
    title: "Day school, day boarding or boarding?",
    text: "What each one looks like on an ordinary Tuesday, and how to tell which suits your family.",
    photo: "front-lawn",
    alt: "Large trees shading the school’s front lawn",
    checked: "2027-01-02",
    sections: [
      {
        h: "Side by side at our school",
        b: [
          {
            table: {
              head: ["", "Day school", "Day boarding", "Boarding"],
              rows: [
                ["Starts", START, START, "Up at 6 AM"],
                ["Ends", LESSONS_END, DAY_BOARDING_END, "Lights off by 10 PM"],
                [
                  "Meals at school",
                  "Tiffin from home",
                  "Lunch",
                  "Breakfast, lunch, snack and dinner",
                ],
                [
                  "Homework",
                  "At home",
                  "Supervised, before home",
                  "Supervised, afternoon and evening",
                ],
                ["Sleeps", "At home", "At home", "In the hostel"],
                [
                  "Fees",
                  "School fee",
                  "School fee and a monthly fee",
                  "School fee and a boarding fee by room",
                ],
              ],
            },
          },
          {
            p: "The classes, the teachers and the CBSE course are the same in all three.",
          },
        ],
      },
      {
        h: "Choose day school when",
        b: [
          {
            list: [
              "Someone is at home in the afternoon.",
              "The journey is short.",
              "Your child is small, or needs quiet after a busy morning.",
            ],
          },
        ],
      },
      {
        h: "Choose day boarding when",
        b: [
          {
            list: [
              "Both parents work until evening.",
              "Homework has become the nightly argument.",
              "You are thinking about boarding and want to try a longer day first.",
            ],
          },
        ],
      },
      {
        h: "Choose boarding when",
        b: [
          {
            list: [
              "Work moves or takes you away, and your child needs one steady place.",
              "The daily journey takes up the time for play and sleep.",
              "Your child wants to go. This matters more than anything else on the list.",
            ],
          },
        ],
      },
      {
        h: "When to wait",
        b: [
          {
            p: "If your child has never slept away from home, or is unsettled by a change in the family, give it time. Start with a few nights at a grandparent’s house, visit the hostel together and talk again in a few months.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can my child move from day school to boarding later?",
        a: "Yes, if the hostel has a place. Day boarding is a good way to try a longer day first.",
      },
      {
        q: "Do boarders and day students study together?",
        a: "Yes. They share the same classrooms, teachers and lessons.",
      },
    ],
  },
  {
    slug: "school-visit-checklist",
    nav: "School visit checklist",
    title: "A checklist for any school visit",
    text: "Twenty things to look at and ask, at our school or anyone else’s. Save it on your phone or print it.",
    photo: "reception",
    alt: "The school reception, with sofas and coloured umbrellas on the ceiling",
    checked: "2027-01-02",
    sections: [
      {
        h: "Before you go",
        b: [
          {
            list: [
              "Go on a working day, when classes are running.",
              "Take your child, and tell them they can ask questions too.",
              "Drive the route at school time.",
              "Look up the affiliation number and read the public disclosure page.",
            ],
          },
        ],
      },
      {
        h: "Look at",
        b: [
          {
            list: [
              "The gate: who checks people in, and who may collect a child?",
              "The toilets and drinking water, on the floor your child would use.",
              "The walls: is the work on them by children?",
              "Two or three notebooks from your child’s class.",
              "The laboratories and the library in use.",
              "How children and teachers speak to each other in the corridor.",
            ],
          },
        ],
      },
      {
        h: "Ask the school",
        b: [
          {
            list: [
              "How many children are in my child’s section?",
              "Who will teach them, and how long have they been here?",
              "How do you help a child who falls behind, or gets ahead?",
              "How will I hear from you, and how often?",
              "What happens when a child is ill, hurt or bullied?",
              "What is the full cost for a year, and what comes back if we leave?",
            ],
          },
        ],
      },
      {
        h: "If there is a hostel",
        b: [
          {
            list: [
              "See a room, a bathroom and the kitchen, not only the lounge.",
              "Ask who sleeps in the building at night and how to reach them.",
              "Ask when boarders can call home and when you can visit.",
            ],
          },
        ],
      },
      {
        h: "On the way home",
        b: [
          {
            list: [
              "Ask your child what they liked and what worried them, before you say what you thought.",
            ],
          },
        ],
      },
    ],
    faqs: [],
  },
];

import type { Metadata } from "next";
import { EnquiryButton } from "@/components/Enquiry";
import { Hero, Invite, Lit, Points, Section } from "@/components/ui";
import { SCHOOL } from "@/lib/school";

export const metadata: Metadata = {
  title: "Care and safety",
  description:
    "How NIMT Beacon School, Ghaziabad, looks after children in class, after lessons and in the hostel, and who to call when something worries you.",
  alternates: { canonical: "/care-and-safety" },
};

const CARE = [
  {
    title: "A gate and a gatehouse",
    text: "Families come in through the yellow gate on Avantika Extension Road, and every visit starts at reception.",
  },
  {
    title: "Play you can see",
    text: "The playground and the lawns sit in the middle of the school, in view of the classrooms.",
  },
  {
    title: "Health on record",
    text: "We ask for your child’s immunisation record, blood group and medical information when they join. Tell us when anything changes.",
  },
  {
    title: "After lessons",
    text: "Day boarders and boarders do their homework in supervised study, with a teacher nearby.",
  },
  {
    title: "In the hostel",
    text: "Boarders keep a steady routine, from waking at 6 to lights off by 10, and eat together four times a day.",
  },
  {
    title: "Encouraged, not pressured",
    text: "Children learn best when they feel safe and are free to ask. We expect effort and we make room for mistakes.",
  },
];

const WORRIED = [
  {
    title: "Tell your child’s teacher",
    text: "Say it early, even if it seems small. Most worries are easier to mend in the first week.",
  },
  {
    title: "Call the school",
    text: `Ring ${SCHOOL.phone} or ask to meet the school’s leaders.`,
  },
  {
    title: "Childline, on 1098",
    text: "India’s free helpline for children, open day and night. Any child or adult can call it. Teach your child the number.",
  },
];

export default function Care() {
  return (
    <>
      <Hero
        path="/care-and-safety"
        title="Care and safety"
        text="Children learn well when they feel safe and known. This is how we look after them, and who to call when something worries you."
        photo="garden-path"
        alt="A paved path beside the classrooms, lined with plants"
      >
        <EnquiryButton kind="visit" className="btn btn-brand">
          Come and see
        </EnquiryButton>
      </Hero>
      <Section
        tone="sky"
        title={
          <>
            How we <Lit>look after them</Lit>
          </>
        }
      >
        <Points items={CARE} />
      </Section>
      <Section
        title={
          <>
            If something <Lit>worries you</Lit>
          </>
        }
      >
        <Points items={WORRIED} tone="bg-cream" />
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={SCHOOL.phoneHref} className="btn btn-brand">
            Call {SCHOOL.phone}
          </a>
          <EnquiryButton kind="question" className="btn btn-line text-brand-deep">
            Write to us
          </EnquiryButton>
        </div>
      </Section>
      <Invite title="Look round before you decide" />
    </>
  );
}

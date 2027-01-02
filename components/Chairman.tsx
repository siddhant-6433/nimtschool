import { More, Photo } from "@/components/ui";

/** Dr Singh's profile, as the group publishes it. `full` tells the whole of it. */
export default function Chairman({ full = false }: { full?: boolean }) {
  const H = full ? "h2" : "h3";
  return (
    <div className="grid items-center gap-9 md:grid-cols-[2fr_3fr] lg:gap-16">
      <Photo
        name="chairman"
        alt="Dr K.P. Singh in a dark suit, patterned tie and glasses"
        ratio="aspect-[4/5]"
        sizes="(min-width: 768px) 38vw, 100vw"
      />
      <div>
        <H className="h2">Dr K.P. Singh</H>
        <p className="mt-2 text-lg font-semibold text-brand-deep">
          Chairman, NIMT Educational Institutions
        </p>
        <div className="lede mt-5 grid gap-4">
          <p>
            Dr Singh opened his first school in Ghaziabad in 1987. The NIMT
            group he founded now runs 17 colleges and schools in Ghaziabad,
            Greater Noida and Kotputli, with more than 10,000 alumni.
          </p>
          <p>
            He holds an M.Sc. in geology from Meerut University and a PhD from
            Jawaharlal Nehru University, and has written or edited more than 18
            books.
          </p>
          {full && (
            <>
              <p>
                One of them,{" "}
                <a
                  className="link"
                  href="https://lccn.loc.gov/98915820"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <cite>Infrastructure in India</cite>
                </a>
                , came out in 1998 and is held by the Library of Congress in
                Washington.
              </p>
              <p>
                He is president of the All India Association of Management and
                Technical Institutions, and has received the Raghunath Pandey
                Vibhuti Samman for his work in education.
              </p>
            </>
          )}
        </div>
        {!full && (
          <div className="mt-4">
            <More href="/leadership">Who leads the school</More>
          </div>
        )}
      </div>
    </div>
  );
}

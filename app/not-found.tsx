import Link from "next/link";
import { SCHOOL } from "@/lib/school";

export default function NotFound() {
  return (
    <div className="wrap py-24 sm:py-32">
      <h1 className="text-4xl font-bold sm:text-5xl">
        We can’t find that page
      </h1>
      <p className="lede mt-5 max-w-xl">
        It may have moved. Try the menu above, go back to the{" "}
        <Link className="link" href="/">
          home page
        </Link>{" "}
        or call us on{" "}
        <a className="link" href={SCHOOL.phoneHref}>
          {SCHOOL.phone}
        </a>
        .
      </p>
    </div>
  );
}

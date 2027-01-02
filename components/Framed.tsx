import Image from "next/image";

// Three students photographed through a paper frame. These are close-ups:
// to take them off the site, delete this file, its section on the home page
// and public/photos/frame-1, frame-2 and frame-3.
const STUDENTS = [
  ["frame-1", "A student at reception"],
  ["frame-2", "A student on the lawn"],
  ["frame-3", "A student on the lawn by the slides"],
];

export default function Framed() {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:gap-6">
      {STUDENTS.map(([name, who]) => (
        <li
          key={name}
          className="relative aspect-[3/4] overflow-hidden rounded-lg sm:rounded-xl"
        >
          <Image
            src={`/photos/${name}.webp`}
            alt={`${who}, seen through a paper frame that reads: This school is nothing without…`}
            fill
            sizes="33vw"
            className="object-cover"
          />
        </li>
      ))}
    </ul>
  );
}

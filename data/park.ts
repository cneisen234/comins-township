import { PICNIC } from "./events";

/** cominstwp.com, boney.html, contact.html and events.html, and the sign at the course. */
export const inTheParkNow = async (): Promise<{ title: string; about?: string }[]> => [
  { title: "Turkey Shoot Putt Putt", about: "Free and open to the public." },
  { title: PICNIC.title, about: `Once a month in summer: potluck at ${PICNIC.potluck}, music at ${PICNIC.music}.` },
  { title: "Boney Park Recreational League" },
  { title: "Ice rink" },
  { title: "Pavilion", about: "To rent it, see the township clerk." },
];

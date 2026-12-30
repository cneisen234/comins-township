import harvestFestival from "@/public/photos/harvest-festival.webp";
import iceRink from "@/public/photos/ice-rink.webp";
import playground from "@/public/photos/playground.webp";
import playhouse from "@/public/photos/playhouse.webp";
import townshipHall from "@/public/photos/township-hall.webp";
import turkeyShootCourse from "@/public/photos/turkey-shoot-course.webp";
import turkeyShootSign from "@/public/photos/turkey-shoot-sign.webp";
import turkeyShootTree from "@/public/photos/turkey-shoot-tree.webp";
import volleyball from "@/public/photos/volleyball.webp";
import type { Photo } from "@/lib/photo";

export const HALL_PHOTO: Photo = { ...townshipHall, alt: "Comins Township Hall: a long, low building with a green gable and a flag out front" };
export const FESTIVAL_PHOTO: Photo = { ...harvestFestival, alt: "Children and families playing pumpkin games around hay bales" };

/** Boney Park, from the township's Facebook page. */
export const parkPhotosNow = async (): Promise<Photo[]> => [
  { ...turkeyShootSign, name: "Turkey Shoot", alt: "People playing putt putt behind a sign: Turkey Shoot Putt-Putt Golf Course, free and open to the public" },
  { ...turkeyShootTree, name: "Tree trunk", alt: "A putt putt hole in a giant hollow tree trunk with a sign: The Turkey Shoot" },
  { ...turkeyShootCourse, name: "Putt putt course", alt: "The putt putt course on a sunny day, with stone edges, green turf and a split-rail fence" },
  { ...iceRink, name: "Ice rink", alt: "The ice rink at night under tall lights, with a fire burning in a fire pit" },
  { ...playground, name: "Playground", alt: "A playground with slides, tunnels and climbers on wood chips" },
  { ...playhouse, name: "Playhouse", alt: "A small playhouse with a porch and a wooden swing, between green benches" },
  { ...volleyball, name: "Volleyball", alt: "Sand volleyball courts with nets, in front of tall pines" },
];

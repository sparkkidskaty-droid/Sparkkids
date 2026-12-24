import type { StaticImageData } from "next/image";
import campPhoto from "@/assets/photos/camp-photo.jpg";
import characterMap from "@/assets/photos/character-map.jpg";
import classDiscussion from "@/assets/photos/class-discussion.jpg";
import courtDrill from "@/assets/photos/court-drill.jpg";
import courtGroup from "@/assets/photos/court-group.jpg";
import courtHuddle from "@/assets/photos/court-huddle.jpg";
import courtLines from "@/assets/photos/court-lines.jpg";
import firstSwing from "@/assets/photos/first-swing.jpg";
import laptopsClose from "@/assets/photos/laptops-close.jpg";
import laptopsWide from "@/assets/photos/laptops-wide.jpg";
import readingCheck from "@/assets/photos/reading-check.jpg";
import readingTable from "@/assets/photos/reading-table.jpg";
import tableGroup from "@/assets/photos/table-group.jpg";
import writingHelp from "@/assets/photos/writing-help.jpg";
import teamAlex from "@/assets/photos/team-alex.jpg";
import teamBenson from "@/assets/photos/team-benson.jpg";
import teamDaniel from "@/assets/photos/team-daniel.jpg";
import teamLincy from "@/assets/photos/team-lincy.jpg";
import teamLydia from "@/assets/photos/team-lydia.jpg";
import teamMatthew from "@/assets/photos/team-matthew.jpg";
import teamRyan from "@/assets/photos/team-ryan.jpg";
import teamWilliam from "@/assets/photos/team-william.jpg";

// Strip location data before adding a photo (see CLAUDE.md, "Photos").
export const photos = {
  campPhoto,
  characterMap,
  classDiscussion,
  courtDrill,
  courtGroup,
  courtHuddle,
  courtLines,
  firstSwing,
  laptopsClose,
  laptopsWide,
  readingCheck,
  readingTable,
  tableGroup,
  writingHelp,
};

// Team portraits, by name as shown on the page. Under 18s need a parent's OK.
// A shared entry lists its photos in the same order as its names.
export const portraits: Partial<Record<string, StaticImageData[]>> = {
  Alex: [teamAlex],
  Benson: [teamBenson],
  Daniel: [teamDaniel],
  "Lincy & Lydia": [teamLincy, teamLydia],
  Matthew: [teamMatthew],
  Ryan: [teamRyan],
  William: [teamWilliam],
};

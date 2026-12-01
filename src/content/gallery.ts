export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type GalleryAlbum = {
  title: string;
  caption: string;
  post: string;
  photos: readonly [GalleryPhoto, ...GalleryPhoto[]];
};

export const gallery: readonly GalleryAlbum[] = [
  {
    title: "ZENSYRA ?26",
    caption: "Photos from the Agni College of Technology symposium I helped lead as overall coordinator.",
    post: "https://www.linkedin.com/posts/sithicksahilahamed_zensyra26-teamwork-leadership-activity-7429381654701559808-i1jY",
    photos: [
      { src: "/gallery/zensyra-1.webp", width: 800, height: 600, alt: "Symposium organizers and faculty pose together at ZENSYRA" },
      { src: "/gallery/zensyra-2.webp", width: 800, height: 600, alt: "Team in suits poses in front of event posters" },
      { src: "/gallery/zensyra-3.webp", width: 800, height: 600, alt: "Symposium group gathers in front of a ZENSYRA banner" },
      { src: "/gallery/zensyra-4.webp", width: 615, height: 1000, alt: "A ZENSYRA event badge and lanyard" },
      { src: "/gallery/zensyra-5.webp", width: 750, height: 1000, alt: "A robot cutout next to a classroom presentation screen" },
      { src: "/gallery/zensyra-6.webp", width: 800, height: 600, alt: "A collage of hand-drawn technology and event posters on a wall" },
      { src: "/gallery/zensyra-7.webp", width: 750, height: 1000, alt: "A hand-drawn Prompt IQ event sign" },
      { src: "/gallery/zensyra-8.webp", width: 800, height: 600, alt: "Participants pose beside a project display" },
      { src: "/gallery/zensyra-9.webp", width: 800, height: 600, alt: "An organizer stands among participants working in a computer lab" },
      { src: "/gallery/zensyra-10.webp", width: 750, height: 1000, alt: "Symposium organizers pose beneath colorful decorations" },
      { src: "/gallery/zensyra-11.webp", width: 800, height: 600, alt: "Attendees pose behind the ZENSYRA sign" },
      { src: "/gallery/zensyra-12.webp", width: 800, height: 600, alt: "A group selfie in the campus hallway" },
    ],
  },
  {
    title: "Tech4Positive Futures Challenge",
    caption: "A Capgemini hackathon focused on solving real problems with feedback from industry mentors.",
    post: "https://www.linkedin.com/posts/sithicksahilahamed_capgemini-tech4positivefutures-hackathon-activity-7484165610151505920-PuMS",
    photos: [
      { src: "/gallery/tech4positive-1.webp", width: 800, height: 798, alt: "Hackathon teammates pose outside beside the Capgemini sign" },
      { src: "/gallery/tech4positive-2.webp", width: 800, height: 533, alt: "A participant presents a large sheet to two people at the front of the room" },
      { src: "/gallery/tech4positive-3.webp", width: 800, height: 843, alt: "Hackathon participants in a room with a green wall" },
      { src: "/gallery/tech4positive-4.webp", width: 800, height: 533, alt: "Two participants look down at their work during the challenge" },
      { src: "/gallery/tech4positive-5.webp", width: 800, height: 533, alt: "Participants sit together at a long table in the hackathon room" },
      { src: "/gallery/tech4positive-6.webp", width: 800, height: 533, alt: "A speaker addresses participants from the front of the room" },
      { src: "/gallery/tech4positive-7.webp", width: 800, height: 533, alt: "A presentation screen displays the Tech4Positive Futures event branding" },
      { src: "/gallery/tech4positive-8.webp", width: 800, height: 533, alt: "A group presents a large sheet in front of a white wall" },
      { src: "/gallery/tech4positive-9.webp", width: 800, height: 533, alt: "Two teammates work together at a table" },
      { src: "/gallery/tech4positive-10.webp", width: 800, height: 533, alt: "Two teammates smile while sitting at a table" },
      { src: "/gallery/tech4positive-11.webp", width: 800, height: 533, alt: "Participants lean over a table to work on a sheet of paper" },
      { src: "/gallery/tech4positive-12.webp", width: 800, height: 533, alt: "Hackathon attendees sit side by side facing the presentation" },
      { src: "/gallery/tech4positive-13.webp", width: 800, height: 533, alt: "Hackathon participants and mentors pose together" },
      { src: "/gallery/tech4positive-14.webp", width: 800, height: 533, alt: "Participants stand in a row holding up their work" },
      { src: "/gallery/tech4positive-15.webp", width: 449, height: 1000, alt: "Two attendees pose outside near the Capgemini building" },
    ],
  },
  {
    title: "Finding confidence through networking",
    caption: "What I learned from starting conversations with founders, developers, and creators.",
    post: "https://www.linkedin.com/posts/sithicksahilahamed_networking-personalgrowth-confidence-activity-7489371822661140481-82qP",
    photos: [
      { src: "/gallery/networking-1.webp", width: 732, height: 402, alt: "An outdoor group selfie with attendees at the networking event" },
    ],
  },
  {
    title: "Day 16 of my DSA challenge",
    caption: "Recursion, base cases, and stack overflow.",
    post: "https://www.linkedin.com/posts/sithicksahilahamed_100daysofcode-dsa-recursion-activity-7262158459809202176-BAbo",
    photos: [
      { src: "/gallery/recursion-notes.jpg", width: 720, height: 1280, alt: "Laptop showing a recursion lesson beside handwritten notes" },
    ],
  },
  {
    title: "Intra-Institutional Idea Competition",
    caption: "An innovation competition at Agni College of Technology.",
    post: "https://www.linkedin.com/posts/sithicksahilahamed_i-am-proud-to-share-that-i-participated-in-activity-7146155171469832194-th-T",
    photos: [
      { src: "/gallery/idea-competition.jpg", width: 1080, height: 1080, alt: "Participation certificate from the Intra-Institutional Idea Competition" },
    ],
  },
];

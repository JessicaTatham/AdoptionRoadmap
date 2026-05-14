export type Section = {
  id: string;
  title: string;
  prompt: string;
  tips: string[];
  placeholder: string;
  recommendedPhotos: number;
  optional?: boolean;
  wordRange?: [number, number]; // [min, max] ideal word count
};

export const SECTIONS: Section[] = [
  {
    id: "letter",
    title: "Dear Expectant Parent",
    prompt:
      "Write directly to the expectant parent(s). Tell them who you are, what daily life with you looks like, and what you hope for their child. Use 'Dear Expectant Parent,' or just 'Hello,' — not 'Dear Birth Mom' (she has not made a decision yet). Aim for 700 to 1,000 words.",
    tips: [
      "Start with who you are, not with your infertility story",
      "Use specific stories and moments instead of generic promises",
      "Acknowledge the difficulty and courage of her decision",
      "Avoid: 'We have always dreamed of being parents'",
      "Do not pressure her to choose you",
    ],
    placeholder:
      "Dear Expectant Parent,\n\nWe want to start by saying how much we admire the love behind the choice you are considering...",
    recommendedPhotos: 2,
    wordRange: [700, 1000],
  },
  {
    id: "our_story",
    title: "Our Story",
    prompt:
      "How did you come together as a family or person? If partnered, how did you meet — what do you love about each other? Why adoption? Keep it conversational, like you're telling a close friend. One to two paragraphs.",
    tips: [
      "Be specific — avoid 'we love to laugh'",
      "Include a real moment or story",
      "Explain adoption naturally, without centering grief",
    ],
    placeholder:
      "We met on a hiking trail in 2018 when neither of us was looking for anyone...",
    recommendedPhotos: 3,
    wordRange: [100, 250],
  },
  {
    id: "about_us",
    title: "About Us",
    prompt:
      "Tell us about each person in your family as an individual. What do you do for work? What are you passionate about? What makes you who you are? Write a paragraph per person. For single-parent profiles, write about yourself in depth.",
    tips: [
      "Write about each person separately",
      "Include personality, not just facts",
      "Mention things a child would find interesting or funny",
    ],
    placeholder:
      "[Name] is the kind of person who remembers everyone's coffee order and once drove four hours to see a meteor shower...",
    recommendedPhotos: 4,
    wordRange: [150, 300],
  },
  {
    id: "home",
    title: "Our Home",
    prompt:
      "Describe where the child will grow up. What is your home like inside? What is the neighborhood like? What parks, libraries, schools, or community spaces are nearby? Help paint a picture of daily life.",
    tips: [
      "Mention specific places nearby",
      "Describe the child's room or where it will be",
      "Include the neighborhood feel — quiet street, near a park, etc.",
    ],
    placeholder:
      "We live in a yellow house with a big backyard and a maple tree we've already mentally earmarked for a tire swing...",
    recommendedPhotos: 4,
    wordRange: [100, 200],
  },
  {
    id: "extended_family",
    title: "Extended Family",
    prompt:
      "Who will be in your child's life? Describe grandparents, siblings, aunts, uncles, cousins, and close family friends who function like family. What role will each person play? How close do they live?",
    tips: [
      "Name and briefly describe each person",
      "Explain proximity — 'live ten minutes away,' 'visit every summer'",
      "Photos: label everyone so it's clear who's who",
    ],
    placeholder:
      "Your child will grow up surrounded by people who have already been waiting for them...",
    recommendedPhotos: 5,
    wordRange: [100, 200],
  },
  {
    id: "pets",
    title: "Our Pets",
    prompt:
      "If you have pets, tell us about them — names, personalities, and how they get along with people and children. Skip this section if you have no pets.",
    tips: [
      "Include photos with other people when you have them",
      "Mention temperament around kids",
      "Keep it brief — one paragraph is plenty",
    ],
    placeholder:
      "Our dog Maple is three years old and firmly believes she is a lap dog despite being 60 pounds...",
    recommendedPhotos: 2,
    wordRange: [50, 150],
    optional: true,
  },
  {
    id: "traditions",
    title: "Traditions and Holidays",
    prompt:
      "What are your specific family traditions? Think annual events, holidays, rituals — things you do every year without thinking about it. Be specific: not 'we celebrate Christmas' but what you actually do on Christmas morning.",
    tips: [
      "The more specific the better",
      "Include cultural and family-specific traditions, not just major holidays",
      "Help them picture the child inside these moments",
    ],
    placeholder:
      "Every summer we rent the same cabin in the mountains for a week...",
    recommendedPhotos: 4,
    wordRange: [100, 200],
  },
  {
    id: "lifestyle",
    title: "How We Spend Our Time",
    prompt:
      "What does a typical weekend look like? What adventures do you go on? What are your hobbies and interests? What will you do with your child? Action beats posed — write about real moments.",
    tips: [
      "Use action shots over posed photos for this section",
      "Include everyday moments, not just highlight reel trips",
      "Connect your interests to things you will share with a child",
    ],
    placeholder:
      "Saturday mornings usually start with a farmers market run and end in the garden or on a trail...",
    recommendedPhotos: 5,
    wordRange: [100, 200],
  },
  {
    id: "parenting",
    title: "Our Parenting Philosophy",
    prompt:
      "What kind of parent do you plan to be? What values matter to you? How will you handle hard conversations — including conversations about adoption and their story? Keep it to one page.",
    tips: [
      "Be specific, not generic ('unconditional love' tells her nothing)",
      "Mention how you will honor their identity and story",
      "Include what support system you have around you",
    ],
    placeholder:
      "We believe children need to feel both rooted and free — to know where they come from and to feel safe going anywhere...",
    recommendedPhotos: 2,
    wordRange: [150, 300],
  },
  {
    id: "closing",
    title: "A Note of Gratitude",
    prompt:
      "Close with something warm and direct. Express genuine gratitude for her courage and for taking the time to read your profile. End with warmth — not pressure. This should be short: 150 to 250 words.",
    tips: [
      "Keep it brief — this is the last thing she reads",
      "Express gratitude without implying she's already decided",
      "Do not end with a sales pitch",
    ],
    placeholder:
      "Whatever you decide, we want you to know that the love you have for this child is already obvious in every choice you are making...",
    recommendedPhotos: 1,
    wordRange: [150, 250],
  },
];

export type SectionInput = {
  id: string;
  text: string;
};

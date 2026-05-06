import art1 from "@/assets/art-1.jpg";
import art2 from "@/assets/art-2.jpg";
import art3 from "@/assets/art-3.jpg";
import art4 from "@/assets/art-4.jpg";
import art5 from "@/assets/art-5.jpg";

export type Verse = {
  reference: string;
  text: string;
  context: string;
  art: string;
};

const ART = [art1, art2, art3, art4, art5];

const RAW: Omit<Verse, "art">[] = [
  {
    reference: "Ezekiel 23:20",
    text: "There she lusted after her lovers, whose genitals were like those of donkeys and whose emission was like that of horses.",
    context: "The prophet Ezekiel, getting graphic about Jerusalem's metaphorical infidelity. NSFW edition.",
  },
  {
    reference: "2 Kings 2:23-24",
    text: "Some boys came out of the town and jeered at him. 'Get out of here, baldy!' they said. He called down a curse, and two bears came and mauled forty-two of the boys.",
    context: "Elisha, defender of receding hairlines, summons divine bears against schoolchildren.",
  },
  {
    reference: "Deuteronomy 25:11-12",
    text: "If two men are fighting and the wife of one comes to rescue her husband, and she reaches out and seizes him by his private parts, you shall cut off her hand. Show her no pity.",
    context: "Mosaic law. Specific. Strangely specific.",
  },
  {
    reference: "Judges 19:29",
    text: "When he reached home, he took a knife and cut up his concubine, limb by limb, into twelve parts and sent them into all the areas of Israel.",
    context: "An express-mail solution from a man with poor conflict-resolution skills.",
  },
  {
    reference: "Numbers 31:17-18",
    text: "Now kill all the boys. And kill every woman who has slept with a man, but save for yourselves every girl who has never slept with a man.",
    context: "Moses, returning from Midian, with logistics that did not age well.",
  },
  {
    reference: "1 Samuel 18:27",
    text: "David took his men with him and went out and killed two hundred Philistines and brought back their foreskins. They counted out the full number to the king so that David might become the king's son-in-law.",
    context: "The world's most uncomfortable dowry receipt.",
  },
  {
    reference: "Genesis 19:30-36",
    text: "Lot's daughters got their father to drink wine, and the older one went in and slept with him… The next night the younger one also went in and slept with him.",
    context: "Post-apocalyptic family planning. Don't try this at home.",
  },
  {
    reference: "Leviticus 20:13",
    text: "If a man also lie with mankind, as he lieth with a woman, both of them have committed an abomination: they shall surely be put to death.",
    context: "The verse that launched a thousand bad arguments.",
  },
  {
    reference: "Deuteronomy 22:28-29",
    text: "If a man happens to meet a virgin who is not pledged to be married and rapes her and they are discovered, he shall pay her father fifty shekels of silver. He must marry the young woman, for he has violated her.",
    context: "Bronze-age criminal justice. Pay fifty shekels, keep the victim.",
  },
  {
    reference: "Hosea 1:2",
    text: "When the Lord began to speak through Hosea, the Lord said to him, 'Go, marry a promiscuous woman and have children with her.'",
    context: "God's first commandment to Hosea: do an object lesson with someone's life.",
  },
  {
    reference: "Exodus 21:20-21",
    text: "Anyone who beats their male or female slave with a rod must be punished if the slave dies as a direct result, but they are not to be punished if the slave recovers after a day or two, since the slave is their property.",
    context: "Property law. Yes, that one.",
  },
  {
    reference: "Numbers 5:27",
    text: "If she has made herself impure and been unfaithful to her husband, this will be the result: When she is made to drink the water that brings a curse, it will enter her, her abdomen will swell and her thigh waste away, and she will become a curse.",
    context: "The bitter water trial — biblical lie-detector by potion.",
  },
  {
    reference: "Ezekiel 4:12",
    text: "Eat the food as you would a loaf of barley bread; bake it in the sight of the people, using human excrement for fuel.",
    context: "God assigning Ezekiel the worst recipe in scripture.",
  },
  {
    reference: "Judges 1:6-7",
    text: "Adoni-Bezek fled, but they chased him and caught him, and cut off his thumbs and big toes.",
    context: "Ancient Near Eastern warfare. Mobility-impairment edition.",
  },
  {
    reference: "Song of Solomon 7:7-8",
    text: "Your stature is like that of the palm, and your breasts like clusters of fruit. I said, 'I will climb the palm tree; I will take hold of its fruit.'",
    context: "The Bible's horniest book, doing its thing.",
  },
];

export const VERSES: Verse[] = RAW.map((v) => ({ ...v, art: ART[0] }));
export const ART_COUNT = ART.length;

function hashString(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

export function getDayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function getOrCreateUserId(): string {
  if (typeof window === "undefined") return "anon";
  const KEY = "wtf-user-id";
  let id = window.localStorage.getItem(KEY);
  if (!id) {
    id =
      (crypto.randomUUID && crypto.randomUUID()) ||
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(KEY, id);
  }
  return id;
}

export function getDailyVerse(
  userId: string,
  date = new Date(),
): { verse: Verse; dayKey: string } {
  const dayKey = getDayKey(date);
  const verseIdx = hashString(`${userId}::${dayKey}`) % VERSES.length;
  const artIdx = hashString(`art::${dayKey}`) % ART.length;
  const verse = { ...VERSES[verseIdx], art: ART[artIdx] };
  return { verse, dayKey };
}


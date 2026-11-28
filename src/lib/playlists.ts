export type Waveform = "sine" | "triangle" | "sawtooth" | "square";

export type TrackSeed = {
  rootMidi: number;
  progression: number; // index into PROGRESSIONS
  tempoMs: number;
  waveform: Waveform;
  brightness: number; // lowpass cutoff Hz
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  duration: number; // seconds
  hue: number; // thumbnail gradient hue
  seed: TrackSeed;
  /** Verified official YouTube video ID — real audio via the YouTube IFrame
   * Player API. Undefined tracks fall back to the synthesized placeholder. */
  youtubeId?: string;
};

/** A titled run of tracks inside a playlist (All Hands is grouped this way). */
export type PlaylistSection = {
  id: string;
  title: string;
  start: number; // index of the section's first track in `tracks`
  count: number;
};

export type Playlist = {
  slug: string;
  path: string;
  name: string;
  shortLabel: string;
  tagline: string;
  tracks: Track[];
  sections?: PlaylistSection[];
};

// deterministic string hash -> [0, 1)
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
}

function seedFor(
  id: string,
  waveform: Waveform,
  tempoRange: [number, number],
  brightnessRange: [number, number]
): TrackSeed {
  const a = hash(id);
  const b = hash(id + "b");
  const c = hash(id + "c");
  return {
    rootMidi: 45 + Math.floor(a * 14), // A2 .. ~G3
    progression: Math.floor(b * PROGRESSIONS.length),
    tempoMs: Math.round(tempoRange[0] + b * (tempoRange[1] - tempoRange[0])),
    waveform,
    brightness: Math.round(
      brightnessRange[0] + c * (brightnessRange[1] - brightnessRange[0])
    ),
  };
}

function hueFor(id: string, base: number, spread: number): number {
  return Math.round((base + hash(id + "hue") * spread) % 360);
}

// chord tone offsets (semitones from root), lounge/jazz voicings
export const PROGRESSIONS: number[][][] = [
  [[0, 3, 7, 10], [5, 9, 12, 14], [0, 4, 7, 11], [9, 12, 15, 19]], // ii-V-I-vi (minor start)
  [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], // I-vi-IV-V
  [[0, 3, 7, 10], [0, 4, 7, 10], [5, 9, 12, 16], [7, 10, 14, 17]], // min7-dom-IVmaj-Vdom
  [[0, 2, 7, 9], [0, 4, 7, 11], [9, 12, 16, 19], [5, 8, 12, 15]], // sus2-maj7-vi-iv
  [[0, 4, 7, 9], [5, 9, 12, 14], [2, 5, 9, 12], [7, 11, 14, 16]], // maj6 wander
];

// Track metadata (title / singer / film & year) reproduces publicly known,
// factual song information only — no lyrics or audio are included anywhere
// in this project. Each `youtubeId` is the official audio upload (YouTube's
// auto-generated art track, delivered by the label), and `duration` is that
// upload's length in seconds. Track ids are fixed so shared links keep
// working if a song moves between categories.
type RawTrack = Pick<Track, "id" | "title" | "artist" | "duration" | "youtubeId">;

const chaiBreakRaw: RawTrack[] = [
  { id: "elevator-1", title: "Zara Sa", artist: "KK · Jannat (2008)", duration: 304, youtubeId: "zv-tbc4F818" },
  { id: "elevator-2", title: "Khuda Jaane", artist: "KK, Shilpa Rao · Bachna Ae Haseeno (2008)", duration: 333, youtubeId: "aG7MaqtWxT8" },
  { id: "elevator-6", title: "Kya Mujhe Pyaar Hai", artist: "KK · Woh Lamhe (2006)", duration: 267, youtubeId: "XPu9ZE4Onzc" },
  { id: "elevator-8", title: "Jashn-E-Bahaara", artist: "Javed Ali · Jodhaa Akbar (2008)", duration: 315, youtubeId: "cr4Tz4JEP40" },
  { id: "elevator-12", title: "Barso Re", artist: "Shreya Ghoshal · Guru (2007)", duration: 330, youtubeId: "lVyc2564rDs" },
  { id: "elevator-13", title: "Jadu Hai Nasha Hai", artist: "Shreya Ghoshal · Jism (2003)", duration: 328, youtubeId: "V9jCjA5BCV4" },
  { id: "elevator-14", title: "Deewani Mastani", artist: "Shreya Ghoshal · Bajirao Mastani (2015)", duration: 340, youtubeId: "eSu6HHRn1UE" },
  { id: "elevator-15", title: "Bahara", artist: "Shreya Ghoshal, Sona Mohapatra · I Hate Luv Storys (2010)", duration: 326, youtubeId: "r6yFwzExp0w" },
  { id: "elevator-17", title: "Chand Sifarish", artist: "Shaan, Kailash Kher · Fanaa (2006)", duration: 276, youtubeId: "ZaURV4XxdPI" },
  { id: "meeting-22", title: "Teri Ore", artist: "Shreya Ghoshal, Rahat Fateh Ali Khan · Singh Is Kinng (2008)", duration: 340, youtubeId: "IQJwEIQ7h04" },
  { id: "meeting-23", title: "Manwa Laage", artist: "Shreya Ghoshal, Arijit Singh · Happy New Year (2014)", duration: 272, youtubeId: "MEjnFgMh3qE" },
  { id: "meeting-24", title: "Main Agar Kahoon", artist: "Sonu Nigam, Shreya Ghoshal · Om Shanti Om (2007)", duration: 308, youtubeId: "8PEqEh1lnNE" },
  { id: "meeting-25", title: "Ajab Si", artist: "KK · Om Shanti Om (2007)", duration: 242, youtubeId: "bdS6OoH1W2A" },
  { id: "meeting-30", title: "Ye Ishq Hai", artist: "Shreya Ghoshal · Jab We Met (2007)", duration: 281, youtubeId: "d_QDYIJSkB8" },
  { id: "meeting-33", title: "Saathiya", artist: "Sonu Nigam, A.R. Rahman · Saathiya (2002)", duration: 357, youtubeId: "p4664nVBMxg" },
  { id: "meeting-36", title: "Salaam-E-Ishq", artist: "Sonu Nigam, Shreya Ghoshal, Kunal Ganjawala, Sadhana Sargam · Salaam-E-Ishq (2007)", duration: 423, youtubeId: "MoJVzTzixzs" },
  { id: "meeting-38", title: "Suno Na", artist: "Shaan · Jhankaar Beats (2003)", duration: 389, youtubeId: "smZ0FbCWF2k" },
  { id: "meeting-39", title: "Haule Haule", artist: "Sukhwinder Singh · Rab Ne Bana Di Jodi (2008)", duration: 264, youtubeId: "gLBoyzFnAdE" },
  { id: "meeting-40", title: "Piyu Bole", artist: "Sonu Nigam, Shreya Ghoshal · Parineeta (2005)", duration: 265, youtubeId: "rvnyVvSRAxs" },
  { id: "friday-92", title: "Ishq Shava", artist: "Shilpa Rao, Raghav Mathur · Jab Tak Hai Jaan (2012)", duration: 270, youtubeId: "DVRM9O3EkHw" },
  { id: "added-101", title: "Judi Jodi", artist: "Shreya Ghoshal · Ramayana (2026)", duration: 239, youtubeId: "AV4_7MoEqtQ" },
  { id: "added-102", title: "Mangal Rang", artist: "Arijit Singh, Shreya Ghoshal · Ramayana (2026)", duration: 277, youtubeId: "jx3vD6yWyAE" },
  { id: "added-103", title: "Jai Jai Ram", artist: "Shreya Ghoshal, Arijit Singh · Ramayana (2026)", duration: 320, youtubeId: "NdAHrwXQIOU" },
  { id: "added-104", title: "Dil Ke Taj Mahal Meinn", artist: "Himesh Reshammiya · Badass Ravi Kumar (2025)", duration: 267, youtubeId: "ArQhVVGu07Y" },
  { id: "added-105", title: "Rehja Re", artist: "Javed Ali, Sunidhi Chauhan · Golmaal: Fun Unlimited (2006)", duration: 306, youtubeId: "849W3wFO0k4" },
  { id: "added-106", title: "Gale Lag Ja", artist: "Javed Ali, Banjyotsna · De Dana Dan (2009)", duration: 252, youtubeId: "nIz7omo603U" },
];

const lunchDhamakaRaw: RawTrack[] = [
  { id: "hold-41", title: "Sheila Ki Jawani", artist: "Sunidhi Chauhan, Vishal Dadlani · Tees Maar Khan (2010)", duration: 282, youtubeId: "AWCifvH9fXQ" },
  { id: "hold-42", title: "Munni Badnaam Hui", artist: "Mamta Sharma, Aishwarya Nigam · Dabangg (2010)", duration: 305, youtubeId: "08ssSX67vWs" },
  { id: "hold-43", title: "Fevicol Se", artist: "Mamta Sharma, Wajid · Dabangg 2 (2012)", duration: 290, youtubeId: "QCc6Vo8_gKU" },
  { id: "hold-44", title: "Chikni Chameli", artist: "Shreya Ghoshal · Agneepath (2012)", duration: 303, youtubeId: "E8zOp4Kqcls" },
  { id: "hold-45", title: "Ooh La La", artist: "Shreya Ghoshal, Bappi Lahiri · The Dirty Picture (2011)", duration: 256, youtubeId: "jRSgZe8aSg0" },
  { id: "hold-46", title: "Halkat Jawani", artist: "Sunidhi Chauhan · Heroine (2012)", duration: 238, youtubeId: "MKruNeA5wKM" },
  { id: "hold-47", title: "Character Dheela", artist: "Neeraj Shridhar, Amrita Kak · Ready (2011)", duration: 226, youtubeId: "GvopEaPnMx8" },
  { id: "hold-48", title: "Laila Main Laila", artist: "Pawni Pandey · Raees (2017)", duration: 307, youtubeId: "-0YEJbeTXEk" },
  { id: "hold-49", title: "Baby Doll", artist: "Kanika Kapoor · Ragini MMS 2 (2014)", duration: 214, youtubeId: "-uqZlkSoEZU" },
  { id: "hold-50", title: "Jumme Ki Raat", artist: "Mika Singh, Palak Muchhal · Kick (2014)", duration: 274, youtubeId: "YKYPp7QI8Rk" },
  { id: "hold-51", title: "Anarkali Disco Chali", artist: "Mamta Sharma, Sukhwinder Singh · Housefull 2 (2012)", duration: 294, youtubeId: "NpfW8t7L9qA" },
  { id: "hold-52", title: "Ghagra", artist: "Rekha Bhardwaj, Vishal Dadlani · Yeh Jawaani Hai Deewani (2013)", duration: 304, youtubeId: "58jgsk7i3gQ" },
  { id: "hold-53", title: "Marjaani Marjaani", artist: "Sukhwinder Singh, Sunidhi Chauhan · Billu (2009)", duration: 324, youtubeId: "xYyV1ZXLVdA" },
  { id: "hold-54", title: "Babli Badmaash", artist: "Sunidhi Chauhan, Anu Malik · Shootout at Wadala (2013)", duration: 268, youtubeId: "VwK-CwlGSJs" },
  { id: "hold-59", title: "Crazy Kiya Re", artist: "Sunidhi Chauhan · Dhoom 2 (2006)", duration: 294, youtubeId: "9BmKKLgp5vM" },
  { id: "hold-60", title: "Beedi", artist: "Sunidhi Chauhan, Sukhwinder Singh · Omkara (2006)", duration: 350, youtubeId: "WeCkQHrGDFo" },
  { id: "monday-69", title: "Tinku Jiya", artist: "Mamta Sharma, Javed Ali · Yamla Pagla Deewana (2011)", duration: 298, youtubeId: "ye9GqoslCKs" },
  { id: "friday-85", title: "Chammak Challo", artist: "Akon, Hamsika Iyer · Ra.One (2011)", duration: 227, youtubeId: "Y943FiZ-Uqw" },
  { id: "friday-98", title: "Kamariya", artist: "Aastha Gill, Divya Kumar · Stree (2018)", duration: 188, youtubeId: "-60Bl9h7u5g" },
  { id: "added-107", title: "Panwadi", artist: "Khesari Lal Yadav, Masoom Sharma, Dev Negi · Sunny Sanskari Ki Tulsi Kumari (2025)", duration: 241, youtubeId: "LL13jLv_2gk" },
  { id: "added-108", title: "Bindaas (Hindi)", artist: "Madhubanti Bagchi, Anirudh Ravichander · Jailer 2 (2026)", duration: 254, youtubeId: "5B1sJybYMcU" },
  { id: "added-142", title: "Bindaas (Tamil)", artist: "Deepthi Suresh, Anirudh Ravichander · Jailer 2 (2026)", duration: 254, youtubeId: "TKV9C7xa8CA" },
  { id: "added-143", title: "Aa Re Pritam Pyaare", artist: "Mamta Sharma, Sarosh Sami · Rowdy Rathore (2012)", duration: 260, youtubeId: "dTmufFzP8p4" },
  { id: "added-109", title: "Shararat", artist: "Madhubanti Bagchi, Jasmine Sandlas · Dhurandhar (2025)", duration: 225, youtubeId: "Jxueyl2VMEI" },
  { id: "added-110", title: "Ramba Ho", artist: "Madhubanti Bagchi · Dhurandhar (2025)", duration: 162, youtubeId: "IfJel-as0cg" },
  { id: "added-111", title: "Run Down The City - Monica", artist: "Reble, Asha Bhosle · Dhurandhar (2025)", duration: 141, youtubeId: "IGtIUhNprbk" },
  { id: "added-112", title: "Rang De Lal (Oye Oye)", artist: "Jasmine Sandlas, Afsana Khan, Reble · Dhurandhar: The Revenge (2026)", duration: 201, youtubeId: "gw1z1d4QpWs" },
];

const mondayJoshRaw: RawTrack[] = [
  { id: "monday-61", title: "Deewangi Deewangi", artist: "Shaan, Udit Narayan, Shreya Ghoshal, Sunidhi Chauhan · Om Shanti Om (2007)", duration: 352, youtubeId: "P_mNFy_dfn4" },
  { id: "monday-62", title: "Dhoom Taana", artist: "Shreya Ghoshal, Abhijeet Bhattacharya, Vishal Dadlani · Om Shanti Om (2007)", duration: 373, youtubeId: "Qx8ShiEImYU" },
  { id: "monday-63", title: "Ta Ra Rum Pum", artist: "Shaan, Mahalakshmi Iyer · Ta Ra Rum Pum (2007)", duration: 235, youtubeId: "3a0Bz8CTDpY" },
  { id: "friday-81", title: "Dhoom Machale", artist: "Sunidhi Chauhan · Dhoom (2004)", duration: 375, youtubeId: "PN4_aNSA1hg" },
  { id: "friday-82", title: "Dhoom Again", artist: "Vishal Dadlani, Dominique Cerejo · Dhoom 2 (2006)", duration: 302, youtubeId: "Ddy-KpIU8xU" },
  { id: "friday-83", title: "Dhoom Machale Dhoom", artist: "Aditi Singh Sharma · Dhoom 3 (2013)", duration: 235, youtubeId: "3CfII_Ua9gk" },
  { id: "friday-84", title: "Kamli", artist: "Sunidhi Chauhan · Dhoom 3 (2013)", duration: 234, youtubeId: "GPNOGZGHJKM" },
  { id: "meeting-34", title: "Dus Bahane", artist: "KK, Shaan · Dus (2005)", duration: 207, youtubeId: "AWhd6xrLtHM" },
  { id: "meeting-28", title: "Right Here Right Now", artist: "Abhishek Bachchan, Sunidhi Chauhan · Bluffmaster! (2005)", duration: 183, youtubeId: "vnEqhR4l3Kk" },
  { id: "monday-75", title: "Malhari", artist: "Vishal Dadlani · Bajirao Mastani (2015)", duration: 244, youtubeId: "hLar2soqAlc" },
  { id: "hold-57", title: "Nagada Sang Dhol", artist: "Shreya Ghoshal, Osman Mir · Goliyon Ki Raasleela Ram-Leela (2013)", duration: 273, youtubeId: "wTFGQVQCGN8" },
  { id: "hold-58", title: "Radha", artist: "Shreya Ghoshal, Udit Narayan, Vishal Dadlani · Student of the Year (2012)", duration: 341, youtubeId: "W_076ZN_n7A" },
  { id: "hold-56", title: "Lovely", artist: "Kanika Kapoor, Ravindra Upadhyay, Miraya Varma, Fateh · Happy New Year (2014)", duration: 221, youtubeId: "2NxGCAvkLNU" },
  { id: "hold-55", title: "Chiggy Wiggy", artist: "Kylie Minogue, Sonu Nigam, Suzanne D'Mello · Blue (2009)", duration: 310, youtubeId: "_xFoazo9bl8" },
  { id: "monday-64", title: "Kiya Kiya", artist: "Anand Raaj Anand, Shweta Pandit · Welcome (2007)", duration: 301, youtubeId: "vjK02kjgDws" },
  { id: "monday-70", title: "Ucha Lamba Kad", artist: "Anand Raaj Anand, Kalpana Patowary · Welcome (2007)", duration: 280, youtubeId: "fwRMpTI4J_8" },
  { id: "monday-71", title: "Dance Pe Chance", artist: "Sunidhi Chauhan, Labh Janjua · Rab Ne Bana Di Jodi (2008)", duration: 261, youtubeId: "Jzdzi0WXaxM" },
  { id: "meeting-26", title: "O Meri Zohra Jabeen", artist: "Himesh Reshammiya · Phir Hera Pheri (2006)", duration: 323, youtubeId: "IpO_-2gFeDs" },
  { id: "meeting-27", title: "Mujhko Yaad Sataye Teri", artist: "Himesh Reshammiya · Phir Hera Pheri (2006)", duration: 279, youtubeId: "yoqc4ig_42g" },
  { id: "meeting-32", title: "Just Chill", artist: "Sonu Nigam, Jayesh Gandhi, Amrita Kak · Maine Pyaar Kyun Kiya (2005)", duration: 324, youtubeId: "3kPOckD4kjg" },
  { id: "added-113", title: "Nagada Nagada", artist: "Sonu Nigam, Javed Ali · Jab We Met (2007)", duration: 228, youtubeId: "AbtYVVtJPl4" },
  { id: "added-114", title: "Tha Kar Ke", artist: "Neeraj Shridhar, Anveshaa · Golmaal Returns (2008)", duration: 267, youtubeId: "afEut0xo0MI" },
  { id: "added-115", title: "Aadat Se Majboor", artist: "Benny Dayal, Ranveer Singh · Ladies vs Ricky Bahl (2011)", duration: 277, youtubeId: "7Fq2ArrUU9c" },
  { id: "added-116", title: "Dhurandhar - Title Track", artist: "Hanumankind, Jasmine Sandlas, Sudhir Yaduvanshi · Dhurandhar (2025)", duration: 156, youtubeId: "WzoSWtDDo1M" },
  { id: "added-117", title: "Ishq Jalakar - Karvaan", artist: "Shahzad Ali, Armaan Khan · Dhurandhar (2025)", duration: 251, youtubeId: "_dV23pgH3Ng" },
  { id: "added-118", title: "Ez-Ez", artist: "Diljit Dosanjh, Hanumankind · Dhurandhar (2025)", duration: 183, youtubeId: "DgdqPbV2fps" },
  { id: "added-119", title: "Move - Yeh Ishq Ishq", artist: "Reble, Sonu Nigam · Dhurandhar (2025)", duration: 205, youtubeId: "CFM3r9TEKXc" },
  { id: "added-120", title: "Aari Aari", artist: "Shashwat Sachdev · Dhurandhar: The Revenge (2026)", duration: 211, youtubeId: "x3_DlgoOXrQ" },
  { id: "added-121", title: "Wild Ride", artist: "Ellisar · Dhurandhar: The Revenge (2026)", duration: 173, youtubeId: "N0CsVUst5Ug" },
  { id: "added-122", title: "Didi (Sher-E-Baloch)", artist: "Khaled, Sons of Yusuf · Dhurandhar: The Revenge (2026)", duration: 153, youtubeId: "C7xkqKq9Z14" },
  { id: "added-123", title: "Destiny - Mann Atkeya", artist: "Token, Vaibhav Gupta, Shahzad Ali · Dhurandhar: The Revenge (2026)", duration: 227, youtubeId: "siIClkiNHDg" },
  { id: "added-124", title: "Kanhaiyya", artist: "Jubin Nautiyal · Dhurandhar: The Revenge (2026)", duration: 294, youtubeId: "-dEfIgb8mp8" },
];

const fridayPartyRaw: RawTrack[] = [
  { id: "friday-88", title: "Kar Gayi Chull", artist: "Badshah, Fazilpuria, Sukriti Kakar, Neha Kakkar · Kapoor & Sons (2016)", duration: 188, youtubeId: "nqsBspRl5Ok" },
  { id: "monday-72", title: "Balam Pichkari", artist: "Shalmali Kholgade, Vishal Dadlani · Yeh Jawaani Hai Deewani (2013)", duration: 289, youtubeId: "d3nBjAuBmME" },
  { id: "monday-74", title: "London Thumakda", artist: "Labh Janjua, Sonu Kakkar, Neha Kakkar · Queen (2014)", duration: 230, youtubeId: "crrHSFnM3ic" },
  { id: "monday-73", title: "Gallan Goodiyaan", artist: "Shankar Mahadevan, Yashita Sharma, Manish Kumar Tipu, Farhan Akhtar, Sukhwinder Singh · Dil Dhadakne Do (2015)", duration: 296, youtubeId: "2wqXLa3vCk0" },
  { id: "monday-65", title: "Ainvayi Ainvayi", artist: "Sunidhi Chauhan, Salim Merchant · Band Baaja Baaraat (2010)", duration: 268, youtubeId: "14tCx65hmXQ" },
  { id: "friday-87", title: "Lungi Dance", artist: "Yo Yo Honey Singh · Chennai Express (2013)", duration: 275, youtubeId: "qny5OwwoYVE" },
  { id: "friday-86", title: "Desi Girl", artist: "Shankar Mahadevan, Sunidhi Chauhan, Vishal Dadlani · Dostana (2008)", duration: 307, youtubeId: "vtfS-7VJDQM" },
  { id: "meeting-37", title: "Jhalak Dikhlaja", artist: "Himesh Reshammiya · Aksar (2006)", duration: 318, youtubeId: "WLZkB9O8XNA" },
  { id: "monday-66", title: "Sajna Ji Vaari Vaari", artist: "Sunidhi Chauhan, Shekhar Ravjiani · Honeymoon Travels Pvt. Ltd (2007)", duration: 222, youtubeId: "EJLjIlrsomk" },
  { id: "monday-67", title: "Kaal Dhamaal", artist: "Kunal Ganjawala, Salim-Sulaiman, Caralisa Monteiro · Kaal (2005)", duration: 281, youtubeId: "e3f--rHlPkU" },
  { id: "monday-68", title: "Bebo", artist: "Alisha Chinai · Kambakkht Ishq (2009)", duration: 262, youtubeId: "vYFyz5B7Yys" },
  { id: "monday-76", title: "Second Hand Jawani", artist: "Miss Pooja, Neha Kakkar, Nakash Aziz · Cocktail (2012)", duration: 241, youtubeId: "xXWI-rJ8nEM" },
  { id: "monday-77", title: "Daaru Desi", artist: "Benny Dayal, Shalmali Kholgade · Cocktail (2012)", duration: 269, youtubeId: "rselze4jvXQ" },
  { id: "monday-78", title: "Twist", artist: "Neeraj Shridhar · Love Aaj Kal (2009)", duration: 299, youtubeId: "qOsckoG43Vs" },
  { id: "monday-79", title: "Subha Hone Na De", artist: "Mika Singh, Shefali Alvares · Desi Boyz (2011)", duration: 289, youtubeId: "_wMsvhz8YSk" },
  { id: "monday-80", title: "Chittiyaan Kalaiyaan", artist: "Meet Bros Anjjan, Kanika Kapoor · Roy (2015)", duration: 246, youtubeId: "WoV26ozCYFc" },
  { id: "friday-89", title: "Party All Night", artist: "Yo Yo Honey Singh · Boss (2013)", duration: 283, youtubeId: "10g-oRFXWUc" },
  { id: "friday-90", title: "Tune Maari Entriyaan", artist: "Vishal Dadlani, KK, Neeti Mohan, Bappi Lahiri · Gunday (2014)", duration: 313, youtubeId: "97k_BD4XkFE" },
  { id: "friday-91", title: "Abhi Toh Party Shuru Hui Hai", artist: "Badshah, Aastha Gill · Khoobsurat (2014)", duration: 180, youtubeId: "XAJSWVvgR2M" },
  { id: "friday-93", title: "Saturday Saturday", artist: "Sharib Toshi, Badshah, Indeep Bakshi, Akriti Kakar · Humpty Sharma Ki Dulhania (2014)", duration: 211, youtubeId: "GHCXVJe2re4" },
  { id: "friday-94", title: "Move Your Lakk", artist: "Diljit Dosanjh, Badshah, Sonakshi Sinha · Noor (2017)", duration: 195, youtubeId: "UygyCQ_2yUc" },
  { id: "friday-95", title: "Angreji Beat", artist: "Yo Yo Honey Singh, Gippy Grewal · International Villager (2011)", duration: 256, youtubeId: "y8hPgsIoxBk" },
  { id: "friday-96", title: "High Heels Te Nachche", artist: "Meet Bros, Jaz Dhami, Yo Yo Honey Singh, Aditi Singh Sharma · Ki & Ka (2016)", duration: 212, youtubeId: "GHZdsKHtioA" },
  { id: "friday-97", title: "Nachde Ne Saare", artist: "Jasleen Royal, Harshdeep Kaur, Siddharth Mahadevan · Baar Baar Dekho (2016)", duration: 195, youtubeId: "D_DGB6-gYRU" },
  { id: "friday-99", title: "Sadi Gali", artist: "Lehmber Hussainpuri · Tanu Weds Manu (2011)", duration: 265, youtubeId: "HfaC9nWKrxw" },
  { id: "friday-100", title: "Fashion Khatam Mujhpe", artist: "Mamta Sharma, Shabab Sabri, Wajid · Dolly Ki Doli (2015)", duration: 264, youtubeId: "UkoUWmk6VHg" },
  { id: "added-125", title: "Tirkit", artist: "Udit Narayan, Payal Dev · Dhindora 2 (2026)", duration: 261, youtubeId: "la65cCgW6DY" },
  { id: "added-126", title: "Hookah Bar", artist: "Himesh Reshammiya, Vineet Singh, Aman Trikha · Khiladi 786 (2012)", duration: 254, youtubeId: "rCwnaOQJoms" },
  { id: "added-127", title: "Make Some Noise For The Desi Boyz", artist: "KK, Bob · Desi Boyz (2011)", duration: 244, youtubeId: "o0ZXANjujO8" },
  { id: "added-128", title: "Hai Jawani Toh Ishq Hona Hai", artist: "Shankar Mahadevan · Hai Jawani Toh Ishq Hona Hai (2026)", duration: 166, youtubeId: "aApToDlkBzc" },
  { id: "added-129", title: "Teri Ni Kararan", artist: "Diljit Dosanjh · Dhurandhar (2025)", duration: 239, youtubeId: "DbrnTlzo3rE" },
  { id: "added-130", title: "Lutt Le Gaya", artist: "Simran Choudhary · Dhurandhar (2025)", duration: 254, youtubeId: "84Lc9SYzGSM" },
  { id: "added-131", title: "Naal Nachna", artist: "Afsana Khan, Reble · Dhurandhar (2025)", duration: 156, youtubeId: "hzXex0AwK24" },
  { id: "added-132", title: "Main Aur Tu", artist: "Jasmine Sandlas, Reble · Dhurandhar: The Revenge (2026)", duration: 211, youtubeId: "0o1tpI7jRsE" },
  { id: "added-133", title: "Hum Pyaar Karne Wale", artist: "Qveen Herby, Anuradha Paudwal, Udit Narayan · Dhurandhar: The Revenge (2026)", duration: 209, youtubeId: "WOrvX3cZj4I" },
];

const lateNightOtRaw: RawTrack[] = [
  { id: "elevator-11", title: "Sun Raha Hai Na Tu", artist: "Shreya Ghoshal · Aashiqui 2 (2013)", duration: 315, youtubeId: "1If9aw74Tj4" },
  { id: "elevator-10", title: "Abhi Mujh Mein Kahin", artist: "Sonu Nigam · Agneepath (2012)", duration: 365, youtubeId: "FFtyFrei6ts" },
  { id: "elevator-9", title: "Kal Ho Naa Ho", artist: "Sonu Nigam · Kal Ho Naa Ho (2003)", duration: 321, youtubeId: "1nrKhy0z6JI" },
  { id: "elevator-4", title: "Alvida", artist: "KK · Life in a Metro (2007)", duration: 339, youtubeId: "g3wCsN5BsaU" },
  { id: "elevator-3", title: "Awarapan Banjarapan", artist: "KK · Jism (2003)", duration: 422, youtubeId: "EkZGKGolYlI" },
  { id: "elevator-5", title: "Beete Lamhe", artist: "KK · The Train (2007)", duration: 298, youtubeId: "8pMiuAXNBf8" },
  { id: "elevator-7", title: "Woh Lamhe", artist: "Atif Aslam · Zeher (2005)", duration: 320, youtubeId: "-xjhuuVXcF0" },
  { id: "elevator-16", title: "Tanha Dil", artist: "Shaan · non-film single (2000)", duration: 291, youtubeId: "VnuAKmEwXiA" },
  { id: "elevator-20", title: "Mann Ki Lagan", artist: "Rahat Fateh Ali Khan · Paap (2003)", duration: 292, youtubeId: "fw31zV1Pxbk" },
  { id: "meeting-35", title: "Bahon Ke Darmiyan", artist: "Alka Yagnik, Hariharan · Khamoshi: The Musical (1996)", duration: 409, youtubeId: "D8X6XhKtUL0" },
  { id: "meeting-29", title: "Bhaage Re Mann", artist: "Sunidhi Chauhan · Chameli (2004)", duration: 334, youtubeId: "k1j1qr0mXPI" },
  { id: "meeting-31", title: "Ishq Sufiyana", artist: "Sunidhi Chauhan · The Dirty Picture (2011)", duration: 328, youtubeId: "BLodJAsYlAg" },
  { id: "elevator-18", title: "Tera Suroor", artist: "Himesh Reshammiya · Aap Kaa Surroor (2007)", duration: 359, youtubeId: "pOWG6v7LbWg" },
  { id: "elevator-19", title: "Aashiq Banaya Aapne", artist: "Himesh Reshammiya, Shreya Ghoshal · Aashiq Banaya Aapne (2005)", duration: 364, youtubeId: "3T8nIOZmx50" },
  { id: "meeting-21", title: "Aap Ki Kashish", artist: "Himesh Reshammiya, Krishna, Ahir · Aashiq Banaya Aapne (2005)", duration: 334, youtubeId: "Y6FWFKXu1FY" },
  { id: "added-134", title: "Tera Mera Rishta (New Version)", artist: "Mustafa Zahid · Awarapan 2 (2026)", duration: 365, youtubeId: "kb_6Vz-k7Wc" },
  { id: "added-135", title: "Gehra Hua", artist: "Arijit Singh, Armaan Khan · Dhurandhar (2025)", duration: 363, youtubeId: "-_1sK2TGKBE" },
  { id: "added-136", title: "Jaan Se Guzarte Hain", artist: "Khan Saab · Dhurandhar: The Revenge (2026)", duration: 333, youtubeId: "Cc5oZAR4E6Y" },
  { id: "added-137", title: "Aakhri Ishq", artist: "Jubin Nautiyal · Dhurandhar: The Revenge (2026)", duration: 263, youtubeId: "BS8il9QTp6c" },
  { id: "added-138", title: "Vaari Jaavan", artist: "Jyoti Nooran, Jasmine Sandlas, Reble · Dhurandhar: The Revenge (2026)", duration: 250, youtubeId: "BuQgRwVJglY" },
  { id: "added-139", title: "Phir Se", artist: "Arijit Singh · Dhurandhar: The Revenge (2026)", duration: 355, youtubeId: "K7oVZub2KmM" },
  { id: "added-140", title: "Jaiye Sajana", artist: "Jasmine Sandlas, Satinder Sartaaj · Dhurandhar: The Revenge (2026)", duration: 181, youtubeId: "MeG-pMSwRsA" },
  { id: "added-141", title: "Tere Ishq Ne", artist: "Jyoti Nooran · Dhurandhar: The Revenge (2026)", duration: 339, youtubeId: "4hXiom9gnhw" },
];

function withSeeds(
  tracks: RawTrack[],
  waveform: Waveform,
  tempoRange: [number, number],
  brightnessRange: [number, number],
  hueBase: number,
  hueSpread: number
): Track[] {
  return tracks.map((t) => ({
    ...t,
    hue: hueFor(t.id, hueBase, hueSpread),
    seed: seedFor(t.id, waveform, tempoRange, brightnessRange),
  }));
}

const chaiBreak = withSeeds(
  chaiBreakRaw,
  "triangle",
  [2600, 3400],
  [1400, 2200],
  32,
  22
);
const lunchDhamaka = withSeeds(
  lunchDhamakaRaw,
  "sawtooth",
  [1900, 2500],
  [2400, 3600],
  330,
  30
);
const mondayJosh = withSeeds(
  mondayJoshRaw,
  "sawtooth",
  [1800, 2400],
  [2600, 3800],
  4,
  20
);
const fridayParty = withSeeds(
  fridayPartyRaw,
  "square",
  [1700, 2200],
  [2800, 4000],
  285,
  35
);
const lateNightOt = withSeeds(
  lateNightOtRaw,
  "sine",
  [2800, 3600],
  [1000, 1700],
  220,
  40
);

// All Hands plays film albums first, then one mood after another. The two
// Dhurandhar albums are pulled out of the moods so each plays as a block.
const DHURANDHAR = "· Dhurandhar (2025)";
const DHURANDHAR_2 = "· Dhurandhar: The Revenge (2026)";

const everything = [
  ...chaiBreak,
  ...lunchDhamaka,
  ...mondayJosh,
  ...fridayParty,
  ...lateNightOt,
];

const fromFilm = (film: string) =>
  everything.filter((t) => t.artist.endsWith(film));

const outsideDhurandhar = (tracks: Track[]) =>
  tracks.filter(
    (t) => !t.artist.endsWith(DHURANDHAR) && !t.artist.endsWith(DHURANDHAR_2)
  );

// the title track opens the album, and so the whole All Hands mix
const dhurandharAlbum = fromFilm(DHURANDHAR).sort(
  (a, b) =>
    Number(b.title.endsWith("Title Track")) -
    Number(a.title.endsWith("Title Track"))
);

const ALL_HANDS_GROUPS: [id: string, title: string, tracks: Track[]][] = [
  ["dhurandhar", "Dhurandhar", dhurandharAlbum],
  ["dhurandhar-2", "Dhurandhar 2", fromFilm(DHURANDHAR_2)],
  ["romantic", "Romantic", outsideDhurandhar(chaiBreak)],
  ["item-songs", "Item Songs", outsideDhurandhar(lunchDhamaka)],
  ["dance-floor", "Dance Floor", outsideDhurandhar(fridayParty)],
  ["high-energy", "High Energy", outsideDhurandhar(mondayJosh)],
  ["late-night", "Late Night", outsideDhurandhar(lateNightOt)],
];

const allHandsSections: PlaylistSection[] = [];
const allHandsTracks: Track[] = [];
for (const [id, title, tracks] of ALL_HANDS_GROUPS) {
  allHandsSections.push({
    id,
    title,
    start: allHandsTracks.length,
    count: tracks.length,
  });
  allHandsTracks.push(...tracks);
}

export const PLAYLISTS: Playlist[] = [
  {
    slug: "all-hands",
    path: "/",
    name: "All Hands",
    shortLabel: "All Hands",
    tagline: "Every mood, every floor, one non-stop mix.",
    tracks: allHandsTracks,
    sections: allHandsSections,
  },
  {
    slug: "chai-break",
    path: "/chai-break",
    name: "Chai Break",
    shortLabel: "Chai Break",
    tagline: "Soft and romantic, one cutting chai long.",
    tracks: chaiBreak,
  },
  {
    slug: "lunch-dhamaka",
    path: "/lunch-dhamaka",
    name: "Lunch Dhamaka",
    shortLabel: "Lunch Dhamaka",
    tagline: "Item songs louder than the tiffin queue.",
    tracks: lunchDhamaka,
  },
  {
    slug: "monday-josh",
    path: "/monday-josh",
    name: "Monday Josh",
    shortLabel: "Monday Josh",
    tagline: "High-energy hits to survive the 9am standup.",
    tracks: mondayJosh,
  },
  {
    slug: "friday-party",
    path: "/friday-party",
    name: "Friday Party",
    shortLabel: "Friday Party",
    tagline: "Dance floor energy for the last hour of the week.",
    tracks: fridayParty,
  },
  {
    slug: "late-night-ot",
    path: "/late-night-ot",
    name: "Late Night OT",
    shortLabel: "Late Night OT",
    tagline: "Slow and moody, for when you are still at your desk.",
    tracks: lateNightOt,
  },
];

export function getPlaylistBySlug(slug: string): Playlist | undefined {
  return PLAYLISTS.find((p) => p.slug === slug);
}

export function getPlaylistByPath(path: string): Playlist {
  return PLAYLISTS.find((p) => p.path === path) ?? PLAYLISTS[0];
}

export const TOTAL_TRACK_COUNT = PLAYLISTS[0].tracks.length;

// lower-cased, punctuation-free, doubled letters collapsed, so that
// "pyare" finds "Pyaare" and "bindas" finds "Bindaas"
function fold(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    // a word that would shrink to one letter ("aa") is left as typed
    .replace(/[a-z0-9]+/g, (word) => {
      const single = word.replace(/([a-z])\1+/g, "$1");
      return single.length > 1 ? single : word;
    })
    .trim();
}

const SEARCH_INDEX = PLAYLISTS[0].tracks.map((track, index) => {
  const section = allHandsSections.find(
    (s) => index >= s.start && index < s.start + s.count
  );
  const moods = PLAYLISTS.slice(1)
    .filter((p) => p.tracks.includes(track))
    .map((p) => p.name);
  return {
    track,
    index,
    title: fold(track.title).split(" "),
    words: fold(
      [track.title, track.artist, section?.title, ...moods].join(" ")
    ).split(" "),
  };
});

/** Searches title, singers, film, year and mood. `index` is the position in
 * All Hands. Matches on the song title come first. */
export function searchTracks(query: string): { track: Track; index: number }[] {
  const terms = fold(query).split(" ").filter(Boolean);
  if (terms.length === 0) return [];
  // a lone digit must match a whole word, or "2" would match every year
  const has = (words: string[], term: string) =>
    words.some((w) => (/^\d$/.test(term) ? w === term : w.startsWith(term)));
  const hits = SEARCH_INDEX.filter((e) => terms.every((t) => has(e.words, t)));
  const inTitle = (e: (typeof hits)[number]) =>
    terms.every((t) => has(e.title, t));
  return [...hits.filter(inTitle), ...hits.filter((e) => !inTitle(e))].map(
    ({ track, index }) => ({ track, index })
  );
}

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

// Official YouTube thumbnail for a track's video — hotlinked from YouTube's
// own CDN (the same image any YouTube embed or share preview shows), not
// downloaded or re-hosted. Falls back to a gradient tile when a track has
// no youtubeId.
export function youtubeThumbnail(track: Track): string | null {
  if (!track.youtubeId) return null;
  return `https://i.ytimg.com/vi/${track.youtubeId}/mqdefault.jpg`;
}

export function shareUrlFor(playlist: Playlist, track: Track): string {
  const params = new URLSearchParams({
    playlist: playlist.slug,
    track: track.id,
  });
  return `/?${params.toString()}`;
}

import { Track, Quote, RadioMemory } from '../types';

export const TRACKS: Track[] = [
  {
    id: 'pehla-nasha',
    title: 'Pehla Nasha',
    movie: 'Jo Jeeta Wohi Sikandar',
    year: 1992,
    coSingers: ['Sadhana Sargam'],
    actorsFeatured: 'Aamir Khan & Ayesha Jhulka',
    composer: 'Jatin-Lalit',
    lyricist: 'Majrooh Sultanpuri',
    youtubeId: 'bydvSfemqcg', // Jukebox / main video or song link
    startSeconds: 0,
    durationSeconds: 295,
    iconicLine: 'Pehla nasha, pehla khumaar... Naya pyaar hai, naya intezaar...',
    lyricsSnippet: `Pehla nasha, pehla khumaar
Naya pyaar hai, naya intezaar
Karlo yakeen, aawaz do
Hum bhi hain tum bhi ho...

Udta hi phiroon in hawaon mein kahin
Ya main jhool jaoon in ghataon mein kahin
Ek kar doon aasmaan aur zameen...`,
    memoryNote: 'Recorded off Radio Ceylon at 10 PM on a cassette. The slow-motion song that defined true love for an entire generation.',
    cassetteSide: 'Side A',
    cassetteIndex: 1,
    genre: 'Classic Romantic',
    awardInfo: 'Filmfare Award Nominee & Evergreen Anthem'
  },
  {
    id: 'mitwa',
    title: 'Mitwa (Sun Mitwa)',
    movie: 'Lagaan',
    year: 2001,
    coSingers: ['Alka Yagnik', 'Sukhwinder Singh'],
    actorsFeatured: 'Aamir Khan & Gracy Singh',
    composer: 'A.R. Rahman',
    lyricist: 'Javed Akhtar',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 296,
    durationSeconds: 320,
    iconicLine: 'Har ghadi badal rahi hai roop zindagi... Sun mitwa, tujhko kya darr hai re!',
    lyricsSnippet: `Har kaali raat ke baad hi ek nayi subah aati hai
Har dukh ke saath hi ek nayi khushi muskuraati hai...

Sun mitwa, tujhko kya darr hai re
Yeh dhartee apni, hai apna ambar re!
Tu aaja re...`,
    memoryNote: 'Played on loud speakers in school annual functions and cricket matches. Uditji’s voice gave unmatched hope and courage.',
    cassetteSide: 'Side A',
    cassetteIndex: 2,
    genre: 'Inspirational / Folk Fusion',
    awardInfo: 'National Award Winning Film Soundtrack'
  },
  {
    id: 'papa-kehte-hain',
    title: 'Papa Kehte Hain',
    movie: 'Qayamat Se Qayamat Tak',
    year: 1988,
    coSingers: [],
    actorsFeatured: 'Aamir Khan',
    composer: 'Anand-Milind',
    lyricist: 'Majrooh Sultanpuri',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 616,
    durationSeconds: 280,
    iconicLine: 'Papa kehte hain bada naam karega... Beta hamara aisa kaam karega!',
    lyricsSnippet: `Papa kehte hain bada naam karega
Beta hamara aisa kaam karega
Magar yeh toh koi na jaane
Ki meri manzil hai kahan...

Baithe hain milke sab yaar apne
Sabke dilon mein armaan yeh hain
Woh zindagi mein kal kya banega
Har ek nazar ka sapna yeh hai...`,
    memoryNote: 'The song every graduate played on guitar at farewells. The breakthrough hit that made Udit Narayan a household icon overnight.',
    cassetteSide: 'Side A',
    cassetteIndex: 3,
    genre: 'Youth Anthem',
    awardInfo: 'Filmfare Award Best Male Playback Singer'
  },
  {
    id: 'kuch-kuch-hota-hai',
    title: 'Kuch Kuch Hota Hai',
    movie: 'Kuch Kuch Hota Hai',
    year: 1998,
    coSingers: ['Alka Yagnik'],
    actorsFeatured: 'Shah Rukh Khan, Kajol & Rani Mukerji',
    composer: 'Jatin-Lalit',
    lyricist: 'Sameer',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 896,
    durationSeconds: 300,
    iconicLine: 'Tum paas aaye, yun muskuraaye... Tumne na jaane kya sapne dikhaaye!',
    lyricsSnippet: `Tum paas aaye, yun muskuraaye
Tumne na jaane kya sapne dikhaaye
Ab toh mera dil, jaage na sota hai
Kya karoon haye, kuch kuch hota hai...

Na jaane kaisa ehsaas hai
Bujhti nahin hai, kya pyaas hai
Kya nasha is pyaar ka
Mujhpe sanam chhaane laga...`,
    memoryNote: 'Friendship bands, basketball courts, cool chains, and Udit Narayan’s smooth opening hum "Hmm hmm, hmm...". Pure 1998 magic.',
    cassetteSide: 'Side A',
    cassetteIndex: 4,
    genre: 'Romantic Duet',
    awardInfo: 'National Film Award & Filmfare Award Winner'
  },
  {
    id: 'tere-naam',
    title: 'Tere Naam (Title Track)',
    movie: 'Tere Naam',
    year: 2003,
    coSingers: ['Alka Yagnik'],
    actorsFeatured: 'Salman Khan & Bhumika Chawla',
    composer: 'Himesh Reshammiya',
    lyricist: 'Sameer',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 1196,
    durationSeconds: 330,
    iconicLine: 'Tere naam humne kiya hai... Jeevan apna sara sanam...',
    lyricsSnippet: `Tere naam humne kiya hai
Jeevan apna sara sanam
Pyaar bahaut karte hain tumse
Ishq hai tu humara sanam...

La la la la...
Laa laa laa...
Tujhse hi jeena, tujhse hi marna!`,
    memoryNote: 'Middle-partition hairstyle craze, Walkman playing on repeat in college hostels. The soulful melancholic high notes remain immortal.',
    cassetteSide: 'Side B',
    cassetteIndex: 1,
    genre: 'Melodramatic Romance',
    awardInfo: 'Highest Selling Audio Cassette Album of 2003'
  },
  {
    id: 'dil-to-pagal-hai',
    title: 'Dil To Pagal Hai',
    movie: 'Dil To Pagal Hai',
    year: 1997,
    coSingers: ['Lata Mangeshkar'],
    actorsFeatured: 'Shah Rukh Khan & Madhuri Dixit',
    composer: 'Uttam Singh',
    lyricist: 'Anand Bakshi',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 1526,
    durationSeconds: 310,
    iconicLine: 'Dil to pagal hai, dil deewana hai... Pehli baar mile hain, milte hi dil ne kaha...',
    lyricsSnippet: `Dil to pagal hai, dil deewana hai
Chaandni raat mein, chupke se aaja re
Dil to pagal hai, dil deewana hai...

Dholak bajne lagi, dil bhi dhadakne laga
Sharam se aanchal surkh hone laga...`,
    memoryNote: 'Rainy season favorite! When Uditji matched notes with Lata Mangeshkar, time literally stopped.',
    cassetteSide: 'Side B',
    cassetteIndex: 2,
    genre: 'Classic Duet',
    awardInfo: 'Filmfare Best Male Playback Singer'
  },
  {
    id: 'chand-chupa-badal-mein',
    title: 'Chand Chupa Badal Mein',
    movie: 'Hum Dil De Chuke Sanam',
    year: 1999,
    coSingers: ['Alka Yagnik'],
    actorsFeatured: 'Salman Khan & Aishwarya Rai',
    composer: 'Ismail Darbar',
    lyricist: 'Mehboob',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 1836,
    durationSeconds: 325,
    iconicLine: 'Chand chupa badal mein, sharma ke meri jaana... Seena se lag ja tu...',
    lyricsSnippet: `Chand chupa badal mein, sharma ke meri jaana
Aaja re aaja re chanda, teri meri baat ho gayi...

Aaya hai chanda, chamka hai chanda
Tujhko dekh ke, sharmaya hai chanda!`,
    memoryNote: 'Karwa Chauth and moonlit terrace night anthems. Udit Narayan’s infectious smile came alive through his vocal texture.',
    cassetteSide: 'Side B',
    cassetteIndex: 3,
    genre: 'Semi-Classical Romance',
    awardInfo: 'National Award Nominee & Filmfare Winner'
  },
  {
    id: 'main-nikla-gaddi-leke',
    title: 'Main Nikla Gaddi Leke',
    movie: 'Gadar: Ek Prem Katha',
    year: 2001,
    coSingers: [],
    actorsFeatured: 'Sunny Deol',
    composer: 'Uttam Singh',
    lyricist: 'Anand Bakshi',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 2161,
    durationSeconds: 290,
    iconicLine: 'Main nikla gaddi leke... O raste par o sadak mein ek mod aaya, main utthe dil chhod aaya!',
    lyricsSnippet: `Main nikla gaddi leke
Ek mod aaya, main utthe dil chhod aaya!
Rabb jaane kab se
Woh mere dil vich basdi si...

Dhol bajao, taali bajao
Pyaar da mausam aaya hai!`,
    memoryNote: 'The road trip & truck journey banger of all times! Sung on full volume in Maruti 800 cars and autos across India.',
    cassetteSide: 'Side B',
    cassetteIndex: 4,
    genre: 'Upbeat Folk / Energetic',
    awardInfo: 'Blockbuster Track of the Decade'
  },
  {
    id: 'ghar-se-nikalte-hi',
    title: 'Ghar Se Nikalte Hi',
    movie: 'Papa Kehte Hain',
    year: 1996,
    coSingers: [],
    actorsFeatured: 'Jugal Hansraj & Mayuri Kango',
    composer: 'Rajesh Roshan',
    lyricist: 'Javed Akhtar',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 2451,
    durationSeconds: 310,
    iconicLine: 'Ghar se nikalte hi, kuch door chalte hi... Raste mein hai uska ghar...',
    lyricsSnippet: `Ghar se nikalte hi, kuch door chalte hi
Raste mein hai uska ghar
Pehli dafa jab use dekha toh
Tham gaya mera yeh safar...

Woh khidki pe aaye toh
Mera chand nikalta hai...`,
    memoryNote: 'Standing near college gates waiting for a glimpse. Pure innocence, bicycling down narrow streets, humming Uditji’s tune.',
    cassetteSide: 'Side A',
    cassetteIndex: 5,
    genre: 'Acoustic Love Song',
    awardInfo: 'Evergreen Radio Favorite'
  },
  {
    id: 'tip-tip-barsa-paani',
    title: 'Tip Tip Barsa Paani',
    movie: 'Mohra',
    year: 1994,
    coSingers: ['Alka Yagnik'],
    actorsFeatured: 'Akshay Kumar & Raveena Tandon',
    composer: 'Viju Shah',
    lyricist: 'Anand Bakshi',
    youtubeId: 'bydvSfemqcg',
    startSeconds: 2761,
    durationSeconds: 290,
    iconicLine: 'Tip tip barsa paani... Paani ne aag lagaai!',
    lyricsSnippet: `Tip tip barsa paani, paani ne aag lagaai
Aag lagi dil mein toh, dil ko teri yaad aai...

Teri yaad aai toh, jal gaya mera tan mann
Bolo main kya karoon...`,
    memoryNote: 'Yellow saree, rain showers, synth keyboard riffs. The ultimate 90s monsoon dance sensation.',
    cassetteSide: 'Side B',
    cassetteIndex: 5,
    genre: 'Sultry Monsoon Dance',
    awardInfo: 'Iconic 90s Cult Classic'
  }
];

export const NOSTALGIA_QUOTES: Quote[] = [
  {
    id: 'q1',
    lyrics: 'Pehla nasha, pehla khumaar... Naya pyaar hai, naya intezaar...',
    song: 'Pehla Nasha',
    movie: 'Jo Jeeta Wohi Sikandar',
    year: 1992,
    vibe: 'First Love Bliss'
  },
  {
    id: 'q2',
    lyrics: 'Papa kehte hain bada naam karega, beta hamara aisa kaam karega!',
    song: 'Papa Kehte Hain',
    movie: 'Qayamat Se Qayamat Tak',
    year: 1988,
    vibe: 'Youth Dreams'
  },
  {
    id: 'q3',
    lyrics: 'Ghar se nikalte hi, kuch door chalte hi... Raste mein hai uska ghar...',
    song: 'Ghar Se Nikalte Hi',
    movie: 'Papa Kehte Hain',
    year: 1996,
    vibe: 'Sweet Secret Crush'
  },
  {
    id: 'q4',
    lyrics: 'Tum paas aaye, yun muskuraaye... Tumne na jaane kya sapne dikhaaye!',
    song: 'Kuch Kuch Hota Hai',
    movie: 'Kuch Kuch Hota Hai',
    year: 1998,
    vibe: 'College Friendship'
  },
  {
    id: 'q5',
    lyrics: 'Tere naam humne kiya hai, jeevan apna sara sanam...',
    song: 'Tere Naam',
    movie: 'Tere Naam',
    year: 2003,
    vibe: 'Deep Heartfelt Devotion'
  },
  {
    id: 'q6',
    lyrics: 'Main nikla gaddi leke, o raste par o sadak mein ek mod aaya...',
    song: 'Main Nikla Gaddi Leke',
    movie: 'Gadar: Ek Prem Katha',
    year: 2001,
    vibe: 'Highway Freedom'
  },
  {
    id: 'q7',
    lyrics: 'Sun mitwa, tujhko kya darr hai re... Yeh dhartee apni, hai apna ambar re!',
    song: 'Mitwa',
    movie: 'Lagaan',
    year: 2001,
    vibe: 'Pure Hope & Unity'
  },
  {
    id: 'q8',
    lyrics: 'Chand chupa badal mein, sharma ke meri jaana...',
    song: 'Chand Chupa Badal Mein',
    movie: 'Hum Dil De Chuke Sanam',
    year: 1999,
    vibe: 'Moonlit Romance'
  }
];

export const RADIO_MEMORIES: RadioMemory[] = [
  {
    id: 'm1',
    author: 'Rajesh Sharma',
    city: 'Kanpur',
    year: '1998',
    message: 'Used to sit near the window with my Nataraj pencil, rewinding the T-Series cassette just to hear Uditji’s opening hum in Pehla Nasha on loop.',
    tag: 'Walkman Days'
  },
  {
    id: 'm2',
    author: 'Ananya Roy',
    city: 'Kolkata',
    year: '2001',
    message: 'Sent a dedication postcard to Radio Mirchi Purani Jeans at 9 PM for my hostel crush. The moment "Kuch Kuch Hota Hai" played, the whole floor cheered!',
    tag: 'Radio Dedication'
  },
  {
    id: 'm3',
    author: 'Vikram Singh',
    city: 'Delhi',
    year: '1996',
    message: 'Bought my first Walkman for ₹650 from Palika Bazaar. The first tape I bought with my pocket money was Papa Kehte Hain soundtrack.',
    tag: 'Pocket Money Dreams'
  },
  {
    id: 'm4',
    author: 'Priya & Rahul',
    city: 'Mumbai',
    year: '2003',
    message: 'We danced to "Dil To Pagal Hai" in the heavy July rains outside lower Parel station. Udit Narayan’s voice was the soundtrack of our wedding 5 years later.',
    tag: 'Monsoon Magic'
  }
];

export const SLANG_PHRASES = [
  '₹35 T-Series Cassette Tape',
  'Pencil-Rewind Master',
  'Radio Ceylon 10 PM Show',
  '4-Head Hi-Fi VCR',
  'Ameer Khan Cap & SRK Cool Chain',
  'Aiwai Chhota Tape Deck',
  'Dolby B Stereo System',
  'Walkman Extra Bass On'
];

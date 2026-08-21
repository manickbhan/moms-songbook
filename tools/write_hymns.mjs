import fs from 'fs';
import path from 'path';

const hymns = [
  {
    num: "01", slug: "down-to-the-river-to-pray",
    title: "Down to the River to Pray",
    artist: "trad. Appalachian", key: "D", feel: "Gentle 4/4", cat: "Spiritual",
    abc: `X: 1
T: Down to the River to Pray
C: trad. Appalachian
M: 4/4
L: 1/4
Q: 1/4=90
K: D
A, A, | "D"D2 D E | "G"E D2 B, | "D"D2 D E | "D"F3 A |
w: As I went down in the ri- ver to pray, Stu-
"D"B2 B d | "D"A F2 E | "D"F A A F | "A"E3 A |
w: dy- ing a- bout that good old way, And who shall wear the
"D"B2 B d | "D"A F2 E | "G"F2 D B, | "D"D3 A |
w: star- ry crown? Good Lord, show me the way! O
"D"A2 A A | "G"B d3 | "D"A2 A A | "A"F E3 |
w: sis- ters, let's go down, Let's go down, come on down!
"D"A2 A A | "G"B d2 B | "D"A F "A"E E | "D"D3 |]
w: O sis- ters, let's go down, Down in the ri- ver to pray.`,
    lyrics: `As I went down in the river to pray,
Studyin' about that good old way,
And who shall wear the starry crown?
Good Lord, show me the way!
O sisters, let's go down,
Let's go down, come on down!
O sisters, let's go down,
Down in the river to pray.`
  },
  {
    num: "03", slug: "it-is-well-with-my-soul",
    title: "It Is Well with My Soul",
    artist: "Ville du Havre (Bliss 1876)", key: "D", feel: "Peaceful", cat: "Hymn",
    abc: `X: 3
T: It Is Well with My Soul
C: Ville du Havre (Bliss 1876)
M: 4/4
L: 1/4
Q: 1/4=90
K: D
A, | "D"D2 D E | "D"F2 F G | "A"A2 A A | "A"E3 E |
w: When peace like a ri- ver at- tend- eth my way, When
"Em"G2 G G | "D"F2 "G"E E | "D"D3 A | "Bm"d2 c B |
w: sor- rows like sea bil- lows roll; What- ev- er my
"F#m"A2 F G | "D"A2 "G"G F | "A"E3 A, | "D"D2 D D |
w: lot, Thou hast taught me to say, It is well, it is
"G"E2 E E | "D"F2 "A"E2 | "D"D4 | "D"A4 | "A"A3 A |
w: well with my soul. It is well, with my
"A"A4 | "D"A3 A | "G"B2 B2 | "D"A2 F2 | "A"E2 E2 | "D"D3 |]
w: soul, It is well, it is well with my soul.`,
    lyrics: `When peace like a river attendeth my way,
When sorrows like sea billows roll;
Whatever my lot, Thou hast taught me to say,
It is well, it is well with my soul.

It is well with my soul,
It is well, it is well with my soul.`
  },
  {
    num: "04", slug: "be-thou-my-vision",
    title: "Be Thou My Vision",
    artist: "Slane (trad. Irish)", key: "D", feel: "Reverent 3/4", cat: "Hymn",
    abc: `X: 4
T: Be Thou My Vision
C: Slane (trad. Irish)
M: 3/4
L: 1/4
Q: 1/4=100
K: D
D | "D"D2 E | "Bm"D2 B, | "G"A,2 B, | "D"D2 D | "D"F2 F |
w: Be Thou my Vi- sion, O Lord of my heart; Naught be all
"A"A2 F | "G"A2 B | "D"A2 A | "G"B2 c | "D"d2 B | "D"A2 F |
w: else to me, save that Thou art; Thou my best Thought, by
"Bm"D2 F | "G"G2 F | "Em"E2 D | "A"B,2 A, | "G"B,2 D | "A"F2 E | "D"D2 |]
w: day or by night, Wa- king or sleep- ing, Thy pre- sence my light.`,
    lyrics: `Be Thou my Vision, O Lord of my heart;
Naught be all else to me, save that Thou art;
Thou my best Thought, by day or by night,
Waking or sleeping, Thy presence my light.`
  },
  {
    num: "05", slug: "holy-holy-holy",
    title: "Holy, Holy, Holy! Lord God Almighty",
    artist: "Nicaea (Dykes 1861)", key: "D", feel: "Majestic", cat: "Hymn",
    abc: `X: 5
T: Holy, Holy, Holy! Lord God Almighty
C: Nicaea (Dykes 1861)
M: 4/4
L: 1/4
Q: 1/4=90
K: D
"D"D D D D | "G"B B "D"A2 | "D"A A "Bm"d "D"A | "G"B B "A"A2 |
w: Ho- ly, ho- ly, ho- ly! Lord God Al- migh- ty!
"A"E E F G | "D"A A "Bm"d2 | "E"c B A G | "A"F2 E2 |
w: Ear- ly in the morn- ing our song shall rise to Thee;
"D"D D D D | "G"B B "D"A2 | "D"A A "Bm"d "A"c | "G"B B "D"A2 |
w: Ho- ly, ho- ly, ho- ly, mer- ci- ful and migh- ty!
"Bm"d2 "F#m"A2 | "G"B "D"A "Bm"F2 | "Em"G2 "A"E2 | "D"D4 |]
w: God in three Per- sons, bles- sed Tri- ni- ty!`,
    lyrics: `Holy, holy, holy! Lord God Almighty!
Early in the morning our song shall rise to Thee;
Holy, holy, holy, merciful and mighty!
God in three Persons, blessed Trinity!`
  },
  {
    num: "06", slug: "come-thou-fount-of-every-blessing",
    title: "Come, Thou Fount of Every Blessing",
    artist: "Nettleton (1813)", key: "G", feel: "Joyful 3/4", cat: "Hymn",
    abc: `X: 6
T: Come, Thou Fount of Every Blessing
C: Nettleton (1813)
M: 3/4
L: 1/4
Q: 1/4=100
K: G
"G"D2 E | "D"G2 G | "C"E2 D | "G"D3 | "G"B2 A | "Em"G2 G | "D"A2 B | "G"G3 |
w: Come, Thou Fount of ev- ery bles- sing, Tune my heart to sing Thy grace;
"G"D2 E | "D"G2 G | "C"E2 D | "G"D3 | "G"B2 A | "Em"G2 G | "D"A2 B | "G"G3 |
w: Streams of mer- cy, ne- ver ceas- ing, Call for songs of loud- est praise.
"G"d2 B | "D"A2 G | "Em"B2 A | "G"G3 | "G"d2 B | "D"A2 G | "Em"B2 A | "G"G3 |
w: Teach me some me- lo- dious son- net, Sung by fla- ming tongues a- bove.
"G"D2 E | "D"G2 G | "C"E2 D | "G"D3 | "G"B2 A | "Em"G2 G | "D"A2 B | "G"G3 |]
w: Praise the mount, I'm fixed up- on it, Mount of Thy re- deem- ing love.`,
    lyrics: `Come, Thou Fount of every blessing,
Tune my heart to sing Thy grace;
Streams of mercy, never ceasing,
Call for songs of loudest praise.

Teach me some melodious sonnet,
Sung by flaming tongues above.
Praise the mount, I'm fixed upon it,
Mount of Thy redeeming love.`
  },
  {
    num: "07", slug: "blessed-assurance",
    title: "Blessed Assurance",
    artist: "Knapp 1873", key: "F", feel: "Confident 9/8", cat: "Hymn",
    abc: `X: 7
T: Blessed Assurance
C: Knapp 1873
M: 9/8
L: 1/8
Q: 3/8=60
K: F
"F"C3 F3 A2 G | "Bb"F3 D3- D3 | "F"C3 F3 A3 | "C"G6- G3 |
w: Bles- sed as- sur- ance, Je- sus is mine! _
"F"C3 F3 A2 G | "Bb"c3 "F"A2 G F3 | "C"G3 E3 C3 | "F"F6- F3 |
w: O what a fore- taste of glo- ry di- vine! _
"F"c3 c3 A2 c | "Bb"B3 G3- G3 | "C"c3 c3 G2 A | "F"B3 A3- A3 |
w: Heir of sal- va- tion, pur- chase of God, _
"F"c3 c3 A2 G | "Bb"c3 "F"A2 G F3 | "C"G3 E3 C3 | "F"F6- F3 |
w: Born of His Spi- rit, washed in His blood. _
"F"c3 c3 A2 c | "Bb"d3 B3- B3 | "C"c3 B3 G2 A | "F"B3 A3- A3 |
w: This is my sto- ry, this is my song, _
"F"c3 c3 A2 G | "Bb"c3 "F"A2 G F3 | "C"G3 E3 C3 | "F"F6- F3 |
w: Prais- ing my Sa- vior all the day long. _
"F"c3 c3 A2 c | "Bb"d3 B3- B3 | "C"c3 B3 G2 A | "F"B3 A3- A3 |
w: This is my sto- ry, this is my song, _
"F"c3 c3 A2 G | "Bb"c3 "F"A2 G F3 | "C"G3 E3 C3 | "F"F6- F3 |]
w: Prais- ing my Sa- vior all the day long. _`,
    lyrics: `Blessed assurance, Jesus is mine!
O what a foretaste of glory divine!
Heir of salvation, purchase of God,
Born of His Spirit, washed in His blood.

This is my story, this is my song,
Praising my Savior all the day long;
This is my story, this is my song,
Praising my Savior all the day long.`
  },
  {
    num: "08", slug: "what-a-friend-we-have-in-jesus",
    title: "What a Friend We Have in Jesus",
    artist: "Converse 1868", key: "F", feel: "Comforting", cat: "Hymn",
    abc: `X: 8
T: What a Friend We Have in Jesus
C: Converse 1868
M: 4/4
L: 1/4
Q: 1/4=90
K: F
C | "F"A2 G F | "Bb"D2 F D | "F"C2 F A | "C"G3 C |
w: What a friend we have in Je- sus, All our sins and griefs to bear! What
"F"A2 G F | "Bb"D2 F D | "F"C2 F "C"E | "F"F3 G |
w: a pri- vi- lege to car- ry Ev- ery- thing to God in prayer! O
"C"G2 F G | "F"A2 G F | "Bb"D2 D "G"G | "C"G3 C |
w: what peace we of- ten for- feit, O what need- less pain we bear, All
"F"A2 G F | "Bb"D2 F D | "F"C2 F "C"E | "F"F3 |]
w: be- cause we do not car- ry Ev- ery- thing to God in prayer!`,
    lyrics: `What a friend we have in Jesus,
All our sins and griefs to bear!
What a privilege to carry
Everything to God in prayer!
O what peace we often forfeit,
O what needless pain we bear,
All because we do not carry
Everything to God in prayer!`
  },
  {
    num: "09", slug: "softly-and-tenderly",
    title: "Softly and Tenderly",
    artist: "Thompson 1880", key: "G", feel: "Gentle 6/8", cat: "Hymn",
    abc: `X: 9
T: Softly and Tenderly
C: Thompson 1880
M: 6/8
L: 1/8
Q: 3/8=60
K: G
"G"B3 B2 A | "C"G3 E3 | "G"D2 D G2 B | "D"A6 |
w: Soft- ly and ten- der- ly Je- sus is call- ing,
"G"B3 B2 A | "C"G3 E3 | "G"D2 D "D"F2 A | "G"G6 |
w: Call- ing for you and for me;
"G"B3 B2 A | "C"G3 E3 | "G"D2 D G2 B | "D"A6 |
w: See, on the por- tals He's wait- ing and watch- ing,
"G"B3 B2 A | "C"G3 E3 | "G"D2 D "D"F2 A | "G"G6 |
w: Watch- ing for you and for me.
"D"A6 | "G"B6 | "C"e3 d3 | "G"B6 |
w: Come home, come home,
"D"A2 A A2 B | "G"c3 B3 | "A"A2 A B2 ^c | "D"d6 |
w: You who are wea- ry, come home;
"G"d3 d2 B | "C"A3 G2 E | "G"D2 D G2 B | "D"A6 |
w: Ear- nest- ly, ten- der- ly, Je- sus is call- ing,
"G"B3 B2 A | "C"G3 E3 | "G"D2 D "D"F2 A | "G"G6 |]
w: Call- ing, O sin- ner, come home!`,
    lyrics: `Softly and tenderly Jesus is calling,
Calling for you and for me;
See, on the portals He's waiting and watching,
Watching for you and for me.

Come home, come home,
You who are weary, come home;
Earnestly, tenderly, Jesus is calling,
Calling, O sinner, come home!`
  },
  {
    num: "10", slug: "nearer-my-god-to-thee",
    title: "Nearer, My God, to Thee",
    artist: "Horbury/Mason 1856", key: "G", feel: "Prayerfully", cat: "Hymn",
    abc: `X: 10
T: Nearer, My God, to Thee
C: Horbury/Mason 1856
M: 4/4
L: 1/4
Q: 1/4=90
K: G
"G"B2 A G | "C"E2 C2 | "G"D2 G B | "D"A4 |
w: Near- er, my God, to Thee, near- er to Thee!
"G"B2 A G | "C"E2 C2 | "G"D2 "D"F A | "G"G4 |
w: E'en though it be a cross that rais- eth me,
"G"d2 d2 | "C"e2 d2 | "G"B2 G2 | "D"A4 |
w: Still all my song shall be,
"G"d2 d2 | "C"e2 d2 | "G"B2 G2 | "D"A4 |
w: near- er, my God, to Thee.
"G"B2 A G | "C"E2 C2 | "G"D2 "D"F A | "G"G4 |]
w: Near- er, my God, to Thee, near- er to Thee!`,
    lyrics: `Nearer, my God, to Thee, nearer to Thee!
E'en though it be a cross that raiseth me,
Still all my song shall be,
nearer, my God, to Thee.
Nearer, my God, to Thee, nearer to Thee!`
  }
];

for (const song of hymns) {
  const mdPath = path.join('songs', `${song.num}-${song.slug}.md`);
  const abcPath = path.join('songs', `${song.num}-${song.slug}.abc`);
  
  const mdContent = `# ${song.title}
**Artist:** ${song.artist}
**Key:** ${song.key}
**Feel:** ${song.feel}
**Category:** ${song.cat}

## Lyrics

${song.lyrics}
`;
  fs.writeFileSync(mdPath, mdContent);
  fs.writeFileSync(abcPath, song.abc);
}
console.log("Rewrote hymns.");

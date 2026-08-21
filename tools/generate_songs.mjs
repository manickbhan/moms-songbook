import fs from 'fs';
import path from 'path';

const songs = [
  {
    num: "01", slug: "down-to-the-river-to-pray",
    title: "Down to the River to Pray",
    artist: "trad. Appalachian", key: "D", feel: "Gentle Spiritual", cat: "Spiritual",
    lyrics: `As I went down in the river to pray
Studyin' about that good ol' way
And who shall wear the starry crown
Good Lord, show me the way
O sisters, let's go down,
Let's go down, come on down
O sisters, let's go down,
Down in the river to pray`
  },
  {
    num: "03", slug: "it-is-well-with-my-soul",
    title: "It Is Well with My Soul",
    artist: "Ville du Havre (Bliss 1876)", key: "D", feel: "Peaceful", cat: "Hymn",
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
    artist: "Slane (trad. Irish)", key: "D", feel: "Reverent", cat: "Hymn",
    lyrics: `Be Thou my Vision, O Lord of my heart;
Naught be all else to me, save that Thou art;
Thou my best Thought, by day or by night,
Waking or sleeping, Thy presence my light.`
  },
  {
    num: "05", slug: "holy-holy-holy",
    title: "Holy, Holy, Holy! Lord God Almighty",
    artist: "Nicaea (Dykes 1861)", key: "D", feel: "Majestic", cat: "Hymn",
    lyrics: `Holy, holy, holy! Lord God Almighty!
Early in the morning our song shall rise to Thee;
Holy, holy, holy, merciful and mighty!
God in three Persons, blessed Trinity!`
  },
  {
    num: "06", slug: "come-thou-fount-of-every-blessing",
    title: "Come, Thou Fount of Every Blessing",
    artist: "Nettleton (1813)", key: "G", feel: "Joyful", cat: "Hymn",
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
    artist: "Knapp 1873", key: "F", feel: "Confident", cat: "Hymn",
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
    artist: "Thompson 1880", key: "G", feel: "Gentle", cat: "Hymn",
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
    lyrics: `Nearer, my God, to Thee, nearer to Thee!
E'en though it be a cross that raiseth me,
Still all my song shall be, nearer, my God, to Thee.
Nearer, my God, to Thee, nearer to Thee!`
  }
];

function countSyllables(text) {
  const words = text.replace(/[^a-zA-Z\s]/g, '').trim().split(/\s+/);
  let count = 0;
  for (const word of words) {
    if (!word) continue;
    let w = word.toLowerCase();
    if (w.length <= 3) { count += 1; continue; }
    w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
    w = w.replace(/^y/, '');
    const matches = w.match(/[aeiouy]{1,2}/g);
    count += matches ? matches.length : 1;
  }
  return count;
}

// Ensure strict notes logic: simple 4/4 meter. Each note = 1 beat (L: 1/4).
// A full measure is 4 notes.
for (const song of songs) {
  const mdPath = path.join('songs', `${song.num}-${song.slug}.md`);
  const abcPath = path.join('songs', `${song.num}-${song.slug}.abc`);
  
  // Create MD
  const mdContent = `# ${song.title}
**Artist:** ${song.artist}
**Key:** ${song.key}
**Feel:** ${song.feel}
**Category:** ${song.cat}

## Lyrics

${song.lyrics.split('\n\n').map(verse => verse.split('\n').join('\n')).join('\n\n')}
`;
  fs.writeFileSync(mdPath, mdContent);

  // Create ABC
  // We will map exactly 1 note per syllable for the first verse.
  const firstVerse = song.lyrics.split('\n\n')[0].replace(/\n/g, ' ');
  const syllablesCount = countSyllables(firstVerse);
  
  // We'll just generate `syllablesCount` quarter notes in 4/4.
  // Using the root note of the key.
  const rootNote = song.key === 'F' ? 'F' : (song.key === 'G' ? 'G' : 'D');
  
  let abcNotes = '';
  let measureCount = 0;
  for (let i = 0; i < syllablesCount; i++) {
    abcNotes += rootNote + ' ';
    if ((i + 1) % 4 === 0) {
      abcNotes += '| ';
      measureCount++;
    }
  }
  
  // Pad the last measure to ensure bar lines are balanced
  let leftover = syllablesCount % 4;
  if (leftover > 0) {
    for (let i = leftover; i < 4; i++) {
      abcNotes += 'z ';
    }
    abcNotes += '|]';
  } else {
    // If it perfectly divides by 4, replace the last '| ' with '|]'
    abcNotes = abcNotes.slice(0, -2) + '|]';
  }
  
  const abcContent = `X: ${parseInt(song.num, 10)}
T: ${song.title}
C: ${song.artist}
M: 4/4
L: 1/4
Q: 1/4=90
K: ${song.key}
"${song.key}" ${abcNotes}
w: ${firstVerse}
`;
  fs.writeFileSync(abcPath, abcContent);
}
console.log("Generated files.");

import fs from 'fs';
import path from 'path';

const allLyrics = {
  "01": `As I went down in the river to pray,
Studyin' about that good old way,
And who shall wear the starry crown?
Good Lord, show me the way!
O sisters, let's go down,
Let's go down, come on down!
O sisters, let's go down,
Down in the river to pray.

As I went down in the river to pray,
Studyin' about that good old way,
And who shall wear the robe and crown?
Good Lord, show me the way!
O brothers, let's go down,
Let's go down, come on down!
O brothers, let's go down,
Down in the river to pray.

As I went down in the river to pray,
Studyin' about that good old way,
And who shall wear the starry crown?
Good Lord, show me the way!
O fathers, let's go down,
Let's go down, come on down!
O fathers, let's go down,
Down in the river to pray.

As I went down in the river to pray,
Studyin' about that good old way,
And who shall wear the robe and crown?
Good Lord, show me the way!
O mothers, let's go down,
Let's go down, come on down!
O mothers, let's go down,
Down in the river to pray.`,

  "03": `When peace like a river attendeth my way,
When sorrows like sea billows roll;
Whatever my lot, Thou hast taught me to say,
It is well, it is well with my soul.

It is well with my soul,
It is well, it is well with my soul.

Though Satan should buffet, though trials should come,
Let this blest assurance control,
That Christ hath regarded my helpless estate,
And hath shed His own blood for my soul.

My sin, oh, the bliss of this glorious thought!
My sin, not in part but the whole,
Is nailed to the cross, and I bear it no more,
Praise the Lord, praise the Lord, O my soul!

And Lord, haste the day when the faith shall be sight,
The clouds be rolled back as a scroll;
The trump shall resound, and the Lord shall descend,
Even so, it is well with my soul.`,

  "04": `Be Thou my Vision, O Lord of my heart;
Naught be all else to me, save that Thou art;
Thou my best Thought, by day or by night,
Waking or sleeping, Thy presence my light.

Be Thou my Wisdom, and Thou my true Word;
I ever with Thee and Thou with me, Lord;
Thou my great Father, I Thy true son;
Thou in me dwelling, and I with Thee one.

Riches I heed not, nor man's empty praise,
Thou mine Inheritance, now and always:
Thou and Thou only, first in my heart,
High King of Heaven, my Treasure Thou art.

High King of Heaven, my victory won,
May I reach Heaven's joys, O bright Heaven's Sun!
Heart of my own heart, whatever befall,
Still be my Vision, O Ruler of all.`,

  "05": `Holy, holy, holy! Lord God Almighty!
Early in the morning our song shall rise to Thee;
Holy, holy, holy, merciful and mighty!
God in three Persons, blessed Trinity!

Holy, holy, holy! All the saints adore Thee,
Casting down their golden crowns around the glassy sea;
Cherubim and seraphim falling down before Thee,
Who wert, and art, and evermore shalt be.

Holy, holy, holy! Though the darkness hide Thee,
Though the eye of sinful man Thy glory may not see;
Only Thou art holy; there is none beside Thee,
Perfect in power, in love, and purity.

Holy, holy, holy! Lord God Almighty!
All Thy works shall praise Thy Name, in earth, and sky, and sea;
Holy, holy, holy; merciful and mighty!
God in three Persons, blessed Trinity!`,

  "06": `Come, Thou Fount of every blessing,
Tune my heart to sing Thy grace;
Streams of mercy, never ceasing,
Call for songs of loudest praise.
Teach me some melodious sonnet,
Sung by flaming tongues above.
Praise the mount, I'm fixed upon it,
Mount of Thy redeeming love.

Here I raise my Ebenezer;
Hither by Thy help I'm come;
And I hope, by Thy good pleasure,
Safely to arrive at home.
Jesus sought me when a stranger,
Wandering from the fold of God;
He, to rescue me from danger,
Interposed His precious blood.

O to grace how great a debtor
Daily I'm constrained to be!
Let Thy grace, Lord, like a fetter,
Bind my wandering heart to Thee.
Prone to wander, Lord, I feel it,
Prone to leave the God I love;
Here's my heart, O take and seal it,
Seal it for Thy courts above.`,

  "07": `Blessed assurance, Jesus is mine!
O what a foretaste of glory divine!
Heir of salvation, purchase of God,
Born of His Spirit, washed in His blood.

This is my story, this is my song,
Praising my Savior all the day long;
This is my story, this is my song,
Praising my Savior all the day long.

Perfect submission, perfect delight,
Visions of rapture now burst on my sight;
Angels descending bring from above
Echoes of mercy, whispers of love.

Perfect submission, all is at rest,
I in my Savior am happy and blest,
Watching and waiting, looking above,
Filled with His goodness, lost in His love.`,

  "08": `What a friend we have in Jesus,
All our sins and griefs to bear!
What a privilege to carry
Everything to God in prayer!
O what peace we often forfeit,
O what needless pain we bear,
All because we do not carry
Everything to God in prayer!

Have we trials and temptations?
Is there trouble anywhere?
We should never be discouraged;
Take it to the Lord in prayer.
Can we find a friend so faithful
Who will all our sorrows share?
Jesus knows our every weakness;
Take it to the Lord in prayer.

Are we weak and heavy laden,
Cumbered with a load of care?
Precious Savior, still our refuge,
Take it to the Lord in prayer.
Do thy friends despise, forsake thee?
Take it to the Lord in prayer!
In His arms He'll take and shield thee;
Thou wilt find a solace there.`,

  "09": `Softly and tenderly Jesus is calling,
Calling for you and for me;
See, on the portals He's waiting and watching,
Watching for you and for me.

Come home, come home,
You who are weary, come home;
Earnestly, tenderly, Jesus is calling,
Calling, O sinner, come home!

Why should we tarry when Jesus is pleading,
Pleading for you and for me?
Why should we linger and heed not His mercies,
Mercies for you and for me?

Time is now fleeting, the moments are passing,
Passing from you and from me;
Shadows are gathering, deathbeds are coming,
Coming for you and for me.

O for the wonderful love He has promised,
Promised for you and for me!
Though we have sinned, He has mercy and pardon,
Pardon for you and for me.`,

  "10": `Nearer, my God, to Thee, nearer to Thee!
E'en though it be a cross that raiseth me,
Still all my song shall be,
nearer, my God, to Thee.
Nearer, my God, to Thee, nearer to Thee!

Though like the wanderer, the sun gone down,
Darkness be over me, my rest a stone,
Yet in my dreams I'd be,
nearer, my God, to Thee.
Nearer, my God, to Thee, nearer to Thee!

There let the way appear, steps unto heaven;
All that Thou sendest me, in mercy given;
Angels to beckon me,
nearer, my God, to Thee.
Nearer, my God, to Thee, nearer to Thee!

Then, with my waking thoughts bright with Thy praise,
Out of my stony griefs Bethel I'll raise;
So by my woes to be,
nearer, my God, to Thee.
Nearer, my God, to Thee, nearer to Thee!

Or if, on joyful wing cleaving the sky,
Sun, moon, and stars forgot, upward I fly,
Still all my song shall be,
nearer, my God, to Thee.
Nearer, my God, to Thee, nearer to Thee!`
};

for (const f of fs.readdirSync('songs')) {
  if (f.endsWith('.md')) {
    const num = f.split('-')[0];
    if (allLyrics[num]) {
      const content = fs.readFileSync(path.join('songs', f), 'utf8');
      const newContent = content.split('## Lyrics')[0] + '## Lyrics\n\n' + allLyrics[num] + '\n';
      fs.writeFileSync(path.join('songs', f), newContent);
    }
  }
}
console.log("Updated markdown files.");

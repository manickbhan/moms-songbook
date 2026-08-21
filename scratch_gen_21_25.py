import os

songs = {
    21: {
        'title': 'Sweet By and By',
        'artist': 'Webster/Root 1864',
        'key': 'G',
        'feel': 'Joyful 4/4',
        'category': 'Hymn',
        'lyrics': """There's a land that is fairer than day,
And by faith we can see it afar;
For the Father waits over the way
To prepare us a dwelling place there.

In the sweet by and by,
We shall meet on that beautiful shore;
In the sweet by and by,
We shall meet on that beautiful shore.""",
        'abc': """X: 21
T: Sweet By and By
C: Webster/Root 1864
M: 4/4
L: 1/4
Q: 1/4=100
K: G
D D | "G"G G B A | "C"G E E E | "G"D D G B | "D"A2
w: There's a land that is fair-er than day, And by faith we can see it a-far;
D D | "G"G G B A | "C"G E E E | "G"D D "D"F A | "G"G2 ||
w: For the Fa-ther waits o-ver the way To pre-pare us a dwell-ing place there.
d c | "G"B3 G | "D"A3 A | d d c A | "G"B2
w: In the sweet by and by, We shall meet on that beau-ti-ful shore;
d c | "C"e3 e | "G"d B G E | D D "D"F A | "G"G2 |]
w: In the sweet by and by, We shall meet on that beau-ti-ful shore."""
    },
    22: {
        'title': 'To God Be the Glory',
        'artist': 'Doane 1875',
        'key': 'F',
        'feel': 'Triumphant 3/4',
        'category': 'Hymn',
        'lyrics': """To God be the glory, great things He hath done;
So loved He the world that He gave us His Son,
Who yielded His life an atonement for sin,
And opened the life gate that all may go in.

Praise the Lord, praise the Lord,
Let the earth hear His voice!
Praise the Lord, praise the Lord,
Let the people rejoice!
O come to the Father, through Jesus the Son,
And give Him the glory, great things He hath done.""",
        'abc': """X: 22
T: To God Be the Glory
C: Doane 1875
M: 3/4
L: 1/4
Q: 1/4=110
K: F
F G | "F"A2 A | A G F | "C"E G2- | G2
w: To God be the glo-ry, great things He hath done;
G A | "C"B2 B | B A G | "F"F A2- | A2
w: So loved He the world that He gave us His Son,
F G | "F"A2 A | A B c | "Bb"d d2- | d2
w: Who yield-ed His life an a-tone-ment for sin,
d d | "F"c2 A | "C"G2 E | "F"F3- | F2 ||
w: And o-pened the life gate that all may go in.
c c | "F"c2 A | F2 A | "C"G3- | G2
w: Praise the Lord, praise the Lord, Let the earth hear His voice!
c c | "C"c2 G | E2 G | "F"F3- | F2
w: Praise the Lord, praise the Lord, Let the peo-ple re-joice!
F G | "F"A2 A | A B c | "Bb"d d2- | d2
w: O come to the Fa-ther, through Je-sus the Son,
d d | "F"c2 A | "C"G2 E | "F"F3- | F2 |]
w: And give Him the glo-ry, great things He hath done."""
    },
    23: {
        'title': 'There Is Power in the Blood',
        'artist': 'Lewis Jones 1899',
        'key': 'G',
        'feel': 'Energetic 4/4',
        'category': 'Gospel',
        'lyrics': """Would you be free from the burden of sin?
There's power in the blood, power in the blood;
Would you o'er evil a victory win?
There's wonderful power in the blood.

There is power, power, wonder-working power
In the blood of the Lamb;
There is power, power, wonder-working power
In the precious blood of the Lamb.""",
        'abc': """X: 23
T: There Is Power in the Blood
C: Lewis Jones 1899
M: 4/4
L: 1/4
Q: 1/4=100
K: G
D | "G"G G G G | G D B, D | "C"E E E E | "G"D3
w: Would you be free from the bur-den of sin? There's pow-er in the blood, pow-er in the blood;
D | "G"G G G G | G D B, D | "D"A A A A | "G"G3 ||
w: Would you o'er e-vil a vic-to-ry win? There's won-der-ful pow-er in the blood.
D | "G"G3 B | A G3 | "C"E E E E | "G"D3
w: There is pow-er, pow-er, won-der-work-ing pow-er In the blood of the Lamb;
D | "G"G3 B | A G3 | "D"F F E F | "G"G3 |]
w: There is pow-er, pow-er, won-der-work-ing pow-er In the pre-cious blood of the Lamb."""
    },
    24: {
        'title': 'When We All Get to Heaven',
        'artist': 'Wilson 1898',
        'key': 'D',
        'feel': 'Joyful 4/4',
        'category': 'Gospel',
        'lyrics': """Sing the wondrous love of Jesus,
Sing His mercy and His grace;
In the mansions bright and blessed
He'll prepare for us a place.

When we all get to heaven,
What a day of rejoicing that will be!
When we all see Jesus,
We'll sing and shout the victory!""",
        'abc': """X: 24
T: When We All Get to Heaven
C: Wilson 1898
M: 4/4
L: 1/4
Q: 1/4=100
K: D
A, | "D"D D F D | "A"E A, A,2 | E E G E | "D"F A A2 |
w: Sing the won-drous love of Je-sus, Sing His mer-cy and His grace;
"D"d d c B | A F D2 | "A"E E F E | "D"D3 ||
w: In the man-sions bright and bles-sed He'll pre-pare for us a place.
D | "D"F3 A | d3 d | "A"c B A G | "D"F3
w: When we all get to hea-ven, What a day of re-joi-cing that will be!
D | "D"F3 A | d3 B | A F "A"F E | "D"D3 |]
w: When we all see Je-sus, We'll sing and shout the vic-to-ry!"""
    },
    25: {
        'title': 'Swing Low, Sweet Chariot',
        'artist': 'trad. spiritual',
        'key': 'G',
        'feel': 'Soulful 4/4',
        'category': 'Spiritual',
        'lyrics': """Swing low, sweet chariot,
Coming for to carry me home;
Swing low, sweet chariot,
Coming for to carry me home.

I looked over Jordan, and what did I see,
Coming for to carry me home?
A band of angels coming after me,
Coming for to carry me home.""",
        'abc': """X: 25
T: Swing Low, Sweet Chariot
C: trad. spiritual
M: 4/4
L: 1/4
Q: 1/4=85
K: G
B | "G"G3 E | D3 B, | D G G B | "D"A3
w: Swing low, sweet cha-ri-ot, Co-ming for to car-ry me home;
B | "G"G3 E | D3 B, | D G "D"B A | "G"G3 ||
w: Swing low, sweet cha-ri-ot, Co-ming for to car-ry me home.
B | "G"G G G E | D D D B, | D G G B | "D"A3
w: I looked o-ver Jor-dan, and what did I see, Co-ming for to car-ry me home?
B | "G"G G G E | D D D B, | D G "D"B A | "G"G3 |]
w: A band of an-gels co-ming af-ter me, Co-ming for to car-ry me home."""
    }
}

for k, v in songs.items():
    slug = v['title'].lower().replace(',', '').replace(' ', '-').replace("'", "").replace('!', '').replace('?', '').replace('(', '').replace(')', '')
    md_path = f"/Users/titan/work/moms-songbook/songs/{k}-{slug}.md"
    abc_path = f"/Users/titan/work/moms-songbook/songs/{k}-{slug}.abc"
    
    with open(md_path, 'w') as f:
        f.write(f"# {v['title']}\n**Artist:** {v['artist']}\n**Key:** {v['key']}\n**Feel:** {v['feel']}\n**Category:** {v['category']}\n\n## Lyrics\n{v['lyrics']}\n")
        
    with open(abc_path, 'w') as f:
        f.write(v['abc'] + '\n')

print("Done 21-25")

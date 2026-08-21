import os

def render_song(num, title, artist, key, feel, category, lyrics, lines):
    slug = title.lower().replace(',', '').replace(' ', '-').replace("'", "").replace('!', '').replace('?', '').replace('(', '').replace(')', '')
    md_path = f"/Users/titan/work/moms-songbook/songs/{num}-{slug}.md"
    abc_path = f"/Users/titan/work/moms-songbook/songs/{num}-{slug}.abc"
    
    with open(md_path, 'w') as f:
        f.write(f"# {title}\n**Artist:** {artist}\n**Key:** {key}\n**Feel:** {feel}\n**Category:** {category}\n\n## Lyrics\n{lyrics}\n")
        
    abc = f"""X: {num}
T: {title}
C: {artist}
M: 4/4
L: 1/4
Q: 1/4=90
K: {key}
"""
    for line in lines:
        abc_line = ""
        w_line = "w:"
        if len(line) > 0 and line[0] == '[M:3/4]':
            abc += "[M:3/4]\n"
            line = line[1:]
        for item in line:
            if isinstance(item, str):
                abc_line += item + " "
            else:
                note, syl = item
                abc_line += note + " "
                if syl:
                    w_line += " " + syl
        abc += abc_line.strip() + "\n"
        if w_line != "w:":
            abc += w_line.strip() + "\n"
    
    abc += "|]\n"
    with open(abc_path, 'w') as f:
        f.write(abc)

def s(note, syl):
    return (note, syl)

songs = []
# 21
songs.append((
    21, 'Sweet By and By', 'Webster/Root 1864', 'G', 'Joyful 4/4', 'Hymn',
    "There's a land that is fairer than day,\nAnd by faith we can see it afar;\nFor the Father waits over the way\nTo prepare us a dwelling place there.\n\nIn the sweet by and by,\nWe shall meet on that beautiful shore;\nIn the sweet by and by,\nWe shall meet on that beautiful shore.",
    [
        [s('D','There\'s'), s('D','a'), '|', '"G"', s('G','land'), s('G','that'), s('B','is'), s('A','fair-'), '|', '"C"', s('G','er'), s('E','than'), s('E2','day,'), '|'],
        ['"G"', s('D','And'), s('D','by'), s('G','faith'), s('B','we'), '|', '"D"', s('A','can'), s('A','see'), s('A','it'), s('A','a-'), '|', '"G"', s('G3','far;'), s('z',''), '|'],
        [s('D','For'), s('D','the'), '|', '"G"', s('G','Fa-'), s('G','ther'), s('B','waits'), s('A','o-'), '|', '"C"', s('G','ver'), s('E','the'), s('E2','way'), '|'],
        ['"G"', s('D','To'), s('D','pre-'), '"D"', s('F','pare'), s('A','us'), '|', '"G"', s('G','a'), s('G','dwell-'), s('G','ing'), s('G','place'), '|', s('G3','there.'), s('z',''), '|'],
        [s('d','In'), s('c','the'), '|', '"G"', s('B2','sweet'), s('G','by'), s('G','and'), '|', '"D"', s('A3','by,'), s('z',''), '|'],
        ['"D"', s('d','We'), s('d','shall'), s('c','meet'), s('A','on'), '|', '"G"', s('B','that'), s('B','beau-'), s('B','ti-'), s('B','ful'), '|', s('B3','shore;'), s('z',''), '|'],
        [s('d','In'), s('c','the'), '|', '"C"', s('e2','sweet'), s('e','by'), s('e','and'), '|', '"G"', s('d','by,'), s('B','We'), s('G','shall'), s('E','meet'), '|'],
        ['"G"', s('D','on'), s('D','that'), '"D"', s('F','beau-'), s('A','ti-'), '|', '"G"', s('G3','ful'), s('z',''), '|']
    ]
))

# 22
songs.append((
    22, 'To God Be the Glory', 'Doane 1875', 'F', 'Triumphant 3/4', 'Hymn',
    "To God be the glory, great things He hath done;\nSo loved He the world that He gave us His Son,\nWho yielded His life an atonement for sin,\nAnd opened the life gate that all may go in.\n\nPraise the Lord, praise the Lord,\nLet the earth hear His voice!\nPraise the Lord, praise the Lord,\nLet the people rejoice!\nO come to the Father, through Jesus the Son,\nAnd give Him the glory, great things He hath done.",
    [
        ['[M:3/4]', s('F','To'), s('G','God'), '|', '"F"', s('A2','be'), s('A','the'), '|', s('A','glo-'), s('G','ry,'), s('F','great'), '|', '"C"', s('E','things'), s('G2','He'), '|', s('G2','hath'), s('G','done;'), '|'],
        [s('G','So'), s('A','loved'), '|', '"C"', s('B2','He'), s('B','the'), '|', s('B','world'), s('A','that'), s('G','He'), '|', '"F"', s('F','gave'), s('A2','us'), '|', s('A2','His'), s('A','Son,'), '|'],
        [s('F','Who'), s('G','yield-'), '|', '"F"', s('A2','ed'), s('A','His'), '|', s('A','life'), s('B','an'), s('c','a-'), '|', '"Bb"', s('d','tone-'), s('d2','ment'), '|', s('d2','for'), s('d','sin,'), '|'],
        [s('d','And'), s('d','o-'), '|', '"F"', s('c2','pened'), s('A','the'), '|', '"C"', s('G2','life'), s('E','gate'), '|', '"F"', s('F3','that'), '|', s('F','all'), s('F','may'), s('F','go'), '|', s('F3','in.'), '|'],
        [s('c','Praise'), s('c','the'), '|', '"F"', s('c2','Lord,'), s('A','praise'), '|', s('F2','the'), s('A','Lord,'), '|', '"C"', s('G3','Let'), '|', s('G','the'), s('G','earth'), s('G','hear'), '|', s('G2','His'), s('G','voice!'), '|'],
        [s('c','Praise'), s('c','the'), '|', '"C"', s('c2','Lord,'), s('G','praise'), '|', s('E2','the'), s('G','Lord,'), '|', '"F"', s('F3','Let'), '|', s('F','the'), s('F','peo-'), s('F','ple'), '|', s('F2','re-'), s('F','joice!'), '|'],
        [s('F','O'), s('G','come'), '|', '"F"', s('A2','to'), s('A','the'), '|', s('A','Fa-'), s('B','ther,'), s('c','through'), '|', '"Bb"', s('d','Je-'), s('d2','sus'), '|', s('d2','the'), s('d','Son,'), '|'],
        [s('d','And'), s('d','give'), '|', '"F"', s('c2','Him'), s('A','the'), '|', '"C"', s('G2','glo-'), s('E','ry,'), '|', '"F"', s('F3','great'), '|', s('F','things'), s('F','He'), s('F','hath'), '|', s('F3','done.'), '|']
    ]
))

# 23
songs.append((
    23, 'There Is Power in the Blood', 'Lewis Jones 1899', 'G', 'Energetic 4/4', 'Gospel',
    "Would you be free from the burden of sin?\nThere's power in the blood, power in the blood;\nWould you o'er evil a victory win?\nThere's wonderful power in the blood.\n\nThere is power, power, wonder-working power\nIn the blood of the Lamb;\nThere is power, power, wonder-working power\nIn the precious blood of the Lamb.",
    [
        [s('D','Would'), '|', '"G"', s('G','you'), s('G','be'), s('G','free'), s('G','from'), '|', s('G','the'), s('D','bur-'), s('B,','den'), s('D','of'), '|', '"C"', s('E','sin?'), s('E','There\'s'), s('E','pow-'), s('E','er'), '|', '"G"', s('D3','in'), s('D','the'), '|'],
        [s('G','blood,'), s('G','pow-'), s('G','er'), s('G','in'), '|', s('G','the'), s('D','blood;'), s('B,','Would'), s('D','you'), '|', '"D"', s('A','o\'er'), s('A','e-'), s('A','vil'), s('A','a'), '|', '"G"', s('G3','vic-'), s('D','to-'), '|'],
        [s('G','ry'), s('G','win?'), s('G','There\'s'), s('G','won-'), '|', s('G','der-'), s('D','ful'), s('B,','pow-'), s('D','er'), '|', '"D"', s('A','in'), s('A','the'), s('A','blood.'), s('z',''), '|'],
        [s('D','There'), '|', '"G"', s('G3','is'), s('B','pow-'), '|', s('A','er,'), s('G2','pow-'), s('G','er,'), '|', '"C"', s('E','won-'), s('E','der-'), s('E','work-'), s('E','ing'), '|', '"G"', s('D3','pow-'), s('D','er'), '|'],
        [s('G3','In'), s('B','the'), '|', s('A','blood'), s('G2','of'), s('G','the'), '|', '"D"', s('F','Lamb;'), s('F','There'), s('E','is'), s('F','pow-'), '|', '"G"', s('G3','er,'), s('D','pow-'), '|'],
        [s('G3','er,'), s('B','won-'), '|', s('A','der-'), s('G2','work-'), s('G','ing'), '|', '"D"', s('F','pow-'), s('F','er'), s('E','In'), s('F','the'), '|', '"G"', s('G3','pre-'), s('G','cious'), '|', s('G','blood'), s('G','of'), s('G','the'), s('G','Lamb.'), '|']
    ]
))

# 24
songs.append((
    24, 'When We All Get to Heaven', 'Wilson 1898', 'D', 'Joyful 4/4', 'Gospel',
    "Sing the wondrous love of Jesus,\nSing His mercy and His grace;\nIn the mansions bright and blessed\nHe'll prepare for us a place.\n\nWhen we all get to heaven,\nWhat a day of rejoicing that will be!\nWhen we all see Jesus,\nWe'll sing and shout the victory!",
    [
        [s('A,','Sing'), '|', '"D"', s('D','the'), s('D','won-'), s('F','drous'), s('D','love'), '|', '"A"', s('E','of'), s('A,2','Je-'), s('A,','sus,'), '|', s('E','Sing'), s('E','His'), s('G','mer-'), s('E','cy'), '|', '"D"', s('F','and'), s('A2','His'), s('A','grace;'), '|'],
        ['"D"', s('d','In'), s('d','the'), s('c','man-'), s('B','sions'), '|', s('A','bright'), s('F','and'), s('D2','bles-'), '|', '"A"', s('E','sed'), s('E','He\'ll'), s('F','pre-'), s('E','pare'), '|', '"D"', s('D3','for'), s('D','us'), '|', s('F3','a'), s('A','place.'), '|'],
        ['"D"', s('d3','When'), s('d','we'), '|', '"A"', s('c','all'), s('B','get'), s('A','to'), s('G','hea-'), '|', '"D"', s('F3','ven,'), s('D','What'), '|', s('F3','a'), s('A','day'), '|'],
        [s('d3','of'), s('B','re-'), '|', s('A','joi-'), s('F','cing'), '"A"', s('F','that'), s('E','will'), '|', '"D"', s('D3','be!'), s('D','When'), '|', s('F3','we'), s('A','all'), '|', s('d3','see'), s('B','Je-'), '|', s('A','sus,'), s('F','We\'ll'), '"A"', s('F','sing'), s('E','and'), '|', '"D"', s('D3','shout'), s('D','the'), '|', s('D','vic-'), s('D','to-'), s('D','ry!'), '|']
    ]
))

# 25
songs.append((
    25, 'Swing Low, Sweet Chariot', 'trad. spiritual', 'G', 'Soulful 4/4', 'Spiritual',
    "Swing low, sweet chariot,\nComing for to carry me home;\nSwing low, sweet chariot,\nComing for to carry me home.\n\nI looked over Jordan, and what did I see,\nComing for to carry me home?\nA band of angels coming after me,\nComing for to carry me home.",
    [
        [s('B','Swing'), '|', '"G"', s('G3','low,'), s('E','sweet'), '|', s('D3','cha-'), s('B,','ri-'), '|', s('D','ot,'), s('G','Co-'), s('G','ming'), s('B','for'), '|', '"D"', s('A3','to'), s('B','car-'), '|'],
        ['"G"', s('G3','ry'), s('E','me'), '|', s('D3','home;'), s('B,','Swing'), '|', s('D','low,'), s('G','sweet'), '"D"', s('B','cha-'), s('A','ri-'), '|', '"G"', s('G3','ot,'), s('B','Co-'), '|'],
        ['"G"', s('G','ming'), s('G','for'), s('G','to'), s('E','car-'), '|', s('D','ry'), s('D','me'), s('D','home.'), s('B,','I'), '|', s('D','looked'), s('G','o-'), s('G','ver'), s('B','Jor-'), '|', '"D"', s('A3','dan,'), s('B','and'), '|'],
        ['"G"', s('G','what'), s('G','did'), s('G','I'), s('E','see,'), '|', s('D','Co-'), s('D','ming'), s('D','for'), s('B,','to'), '|', s('D','car-'), s('G','ry'), '"D"', s('B','me'), s('A','home?'), '|', '"G"', s('G3','A'), s('B','band'), '|'],
        ['"G"', s('G','of'), s('G','an-'), s('G','gels'), s('E','co-'), '|', s('D','ming'), s('D','af-'), s('D','ter'), s('B,','me,'), '|', s('D','Co-'), s('G','ming'), '"D"', s('B','for'), s('A','to'), '|', '"G"', s('G3','car-'), s('G','ry'), '|', s('G','me'), s('G','home.'), '|']
    ]
))

# 26
songs.append((
    26, 'Go Tell It on the Mountain', 'trad. spiritual', 'G', 'Joyful 4/4', 'Spiritual',
    "Go tell it on the mountain,\nOver the hills and everywhere;\nGo tell it on the mountain,\nThat Jesus Christ is born!\n\nWhile shepherds kept their watching\nO'er silent flocks by night,\nBehold throughout the heavens\nThere shone a holy light.",
    [
        [s('D','Go'), '|', '"G"', s('G2','tell'), s('G','it'), s('B','on'), '|', '"D"', s('A2','the'), s('A','moun-'), s('A','tain,'), '|', '"G"', s('B2','O-'), s('d','ver'), s('B','the'), '|', '"C"', s('A2','hills'), s('G','and'), '"D"', s('F','ev-'), s('A','ery-'), '|'],
        ['"G"', s('G2','where;'), s('z',''), s('D','Go'), '|', s('G2','tell'), s('G','it'), s('B','on'), '|', '"D"', s('A2','the'), s('A','moun-'), s('A','tain,'), '|', '"G"', s('B','That'), s('B','Je-'), '"D"', s('A','sus'), s('A','Christ'), '|', '"G"', s('G3','is'), s('G','born!'), '|'],
        [s('B','While'), '|', '"G"', s('d2','shep-'), s('B','herds'), s('d','kept'), '|', '"C"', s('e2','their'), s('e','watch-'), s('e','ing'), '|', '"G"', s('d','O\'er'), s('d','si-'), s('B','lent'), s('G','flocks'), '|', '"D"', s('A3','by'), s('B','night,'), '|'],
        ['"G"', s('d2','Be-'), s('B','hold'), s('d','through-'), '|', '"C"', s('e2','out'), s('e','the'), s('e','hea-'), '|', '"G"', s('d','vens'), s('d','There'), '"D"', s('A','shone'), s('A','a'), '|', '"G"', s('G3','ho-'), s('G','ly'), s('G','light.'), '|']
    ]
))

# 27
songs.append((
    27, 'He\'s Got the Whole World in His Hands', 'trad. spiritual', 'F', 'Joyful 4/4', 'Spiritual',
    "He's got the whole world in His hands,\nHe's got the whole world in His hands,\nHe's got the whole world in His hands,\nHe's got the whole world in His hands.\n\nHe's got the little tiny baby in His hands,\nHe's got the little tiny baby in His hands,\nHe's got the little tiny baby in His hands,\nHe's got the whole world in His hands.",
    [
        [s('C','He\'s'), s('C','got'), s('F','the'), '|', '"F"', s('A2','whole'), s('A2','world'), '|', s('A','in'), s('A','His'), s('A2','hands,'), '|', s('C','He\'s'), s('C','got'), s('F','the'), '|'],
        ['"C"', s('G2','whole'), s('G2','world'), '|', s('G','in'), s('G','His'), s('G2','hands,'), '|', s('C','He\'s'), s('C','got'), s('E','the'), '|'],
        ['"F"', s('F2','whole'), s('F2','world'), '|', s('F','in'), s('F','His'), s('F2','hands,'), '|', s('F','He\'s'), s('F','got'), s('F','the'), '|'],
        ['"Bb"', s('d2','whole'), s('d2','world'), '|', '"F"', s('c','in'), s('c','His'), '"C"', s('G2','hands.'), '|', '"F"', s('F3','He\'s'), s('F','got'), '|'],
        [s('C','the'), s('C','lit-'), s('F','tle'), '|', '"F"', s('A2','ti-'), s('A2','ny'), '|', s('A','ba-'), s('A','by'), s('A2','in'), '|', s('C','His'), s('C','hands,'), s('F','He\'s'), '|'],
        ['"C"', s('G2','got'), s('G2','the'), '|', s('G','lit-'), s('G','tle'), s('G2','ti-'), '|', s('C','ny'), s('C','ba-'), s('E','by'), '|'],
        ['"F"', s('F2','in'), s('F2','His'), '|', s('F','hands,'), s('F','He\'s'), s('F2','got'), '|', s('F','the'), s('F','lit-'), s('F','tle'), '|'],
        ['"Bb"', s('d2','ti-'), s('d2','ny'), '|', '"F"', s('c','ba-'), s('c','by'), '"C"', s('G2','in'), '|', '"F"', s('F3','His'), s('F','hands.'), '|']
    ]
))

# 28
songs.append((
    28, 'When the Saints Go Marching In', 'trad. spiritual', 'F', 'Lively 4/4', 'Spiritual',
    "Oh, when the saints go marching in,\nOh, when the saints go marching in,\nLord, I want to be in that number,\nWhen the saints go marching in.\n\nOh, when the sun begins to shine,\nOh, when the sun begins to shine,\nLord, I want to be in that number,\nWhen the sun begins to shine.",
    [
        [s('F','Oh,'), s('A','when'), s('B','the'), '|', '"F"', s('c4','saints'), '|', s('z',''), s('F','go'), s('A','mar-'), s('B','ching'), '|', s('c4','in,'), '|', s('z',''), s('F','Oh,'), s('A','when'), s('B','the'), '|'],
        [s('c2','saints'), s('A2','go'), '|', s('F2','mar-'), s('A2','ching'), '|', '"C"', s('G4','in,'), '|', s('z',''), s('G','Lord,'), s('G','I'), s('A','want'), '|'],
        ['"F"', s('B2','to'), s('B2','be'), '|', '"Bb"', s('A2','in'), s('G2','that'), '|', '"F"', s('F2','num-'), s('A2','ber,'), '|', s('z',''), s('F','When'), s('A','the'), s('B','saints'), '|'],
        ['"C"', s('c2','go'), s('A2','mar-'), '|', s('G2','ching'), s('G2','in.'), '|', '"F"', s('F4','Oh,'), '|', s('F','when'), s('A','the'), s('B','sun'), s('c','be-'), '|'],
        [s('c4','gins'), '|', s('z',''), s('F','to'), s('A','shine,'), s('B','Oh,'), '|', s('c4','when'), '|', s('z',''), s('F','the'), s('A','sun'), s('B','be-'), '|'],
        [s('c2','gins'), s('A2','to'), '|', s('F2','shine,'), s('A2','Lord,'), '|', '"C"', s('G4','I'), '|', s('z',''), s('G','want'), s('G','to'), s('A','be'), '|'],
        ['"F"', s('B2','in'), s('B2','that'), '|', '"Bb"', s('A2','num-'), s('G2','ber,'), '|', '"F"', s('F2','When'), s('A2','the'), '|', s('z',''), s('F','sun'), s('A','be-'), s('B','gins'), '|'],
        ['"C"', s('c2','to'), s('A2','shine.'), '|', s('G2','Lord,'), s('G2','I'), '|', '"F"', s('F4','want'), '|', s('F','to'), s('F','be'), s('F','in'), s('F','that'), '|', s('F4','num-'), '|', s('F4','ber.'), '|']
    ]
))

# 29
songs.append((
    29, 'Were You There (When They Crucified My Lord)', 'trad. spiritual', 'D', 'Reverent 4/4', 'Spiritual',
    "Were you there when they crucified my Lord?\nWere you there when they crucified my Lord?\nOh, sometimes it causes me to tremble, tremble, tremble.\nWere you there when they crucified my Lord?\n\nWere you there when they nailed Him to the tree?\nWere you there when they nailed Him to the tree?\nOh, sometimes it causes me to tremble, tremble, tremble.\nWere you there when they nailed Him to the tree?",
    [
        [s('D','Were'), s('F','you'), '|', '"D"', s('A2','there'), s('F2','when'), '|', s('A2','they'), s('B2','cru-'), '|', s('A2','ci-'), s('F2','fied'), '|', s('E2','my'), s('D2','Lord?'), '|'],
        [s('D','Were'), s('F','you'), '|', '"A"', s('A2','there'), s('F2','when'), '|', s('A2','they'), s('B2','cru-'), '|', s('A2','ci-'), s('F2','fied'), '|', s('E2','my'), s('E2','Lord?'), '|'],
        [s('F','Oh,'), s('A','some-'), '|', '"D"', s('d3','times'), s('d','it'), '|', s('d2','cau-'), s('B2','ses'), '|', '"G"', s('d2','me'), s('B2','to'), '|', '"D"', s('A2','trem-'), s('F2','ble,'), '|'],
        [s('A2','trem-'), s('F2','ble,'), '|', '"A"', s('A2','trem-'), s('E2','ble.'), '|', s('D','Were'), s('F','you'), '|', '"D"', s('A2','there'), s('F2','when'), '|'],
        [s('A2','they'), s('B2','cru-'), '|', s('A2','ci-'), '"A"', s('F2','fied'), '|', s('E2','my'), '"D"', s('D2','Lord?'), '|', s('D','Were'), s('F','you'), '|'],
        ['"D"', s('A2','there'), s('F2','when'), '|', s('A2','they'), s('B2','nailed'), '|', s('A2','Him'), s('F2','to'), '|', s('E2','the'), s('D2','tree?'), '|'],
        [s('D','Were'), s('F','you'), '|', '"A"', s('A2','there'), s('F2','when'), '|', s('A2','they'), s('B2','nailed'), '|', s('A2','Him'), s('F2','to'), '|', s('E2','the'), s('E2','tree?'), '|'],
        [s('F','Oh,'), s('A','some-'), '|', '"D"', s('d3','times'), s('d','it'), '|', s('d2','cau-'), s('B2','ses'), '|', '"G"', s('d2','me'), s('B2','to'), '|', '"D"', s('A2','trem-'), s('F2','ble,'), '|'],
        [s('A2','trem-'), s('F2','ble,'), '|', '"A"', s('A2','trem-'), s('E2','ble.'), '|', s('D','Were'), s('F','you'), '|', '"D"', s('A2','there'), s('F2','when'), '|'],
        [s('A2','they'), s('B2','nailed'), '|', s('A2','Him'), '"A"', s('F2','to'), '|', s('E2','the'), '"D"', s('D2','tree?'), '|']
    ]
))

# 30
songs.append((
    30, 'Praise to the Lord, the Almighty', 'Lobe den Herren 1663', 'F', 'Triumphant 3/4', 'Hymn',
    "Praise to the Lord, the Almighty, the King of creation!\nO my soul, praise Him, for He is thy health and salvation!\nAll ye who hear, now to His temple draw near;\nPraise Him in glad adoration.\n\nPraise to the Lord, who o'er all things so wondrously reigneth,\nShelters thee under His wings, yea, so gently sustaineth!\nHast thou not seen how thy desires e'er have been\nGranted in what He ordaineth?",
    [
        ['[M:3/4]'],
        ['"F"', s('F','Praise'), s('F','to'), s('c','the'), '|', s('A2','Lord,'), s('G','the'), '|', s('F','Al-'), s('E','migh-'), s('D','ty,'), '|', '"C"', s('C','the'), s('D','King'), s('E','of'), '|', '"F"', s('F2','cre-'), s('F','a-'), '|', s('F3','tion!'), '|'],
        ['"F"', s('F','O'), s('F','my'), s('c','soul,'), '|', s('A2','praise'), s('G','Him,'), '|', s('F','for'), s('E','He'), s('D','is'), '|', '"C"', s('C','thy'), s('D','health'), s('E','and'), '|', '"F"', s('F2','sal-'), s('F','va-'), '|', s('F3','tion!'), '|'],
        ['"C"', s('c','All'), s('c','ye'), s('c','who'), '|', '"Bb"', s('d3','hear,'), '|', '"F"', s('A','now'), s('A','to'), s('A','His'), '|', '"C"', s('c3','tem-'), '|', '"F"', s('c','ple'), s('B','draw'), s('A','near;'), '|'],
        ['"C"', s('G3','Praise'), '|', s('G','Him'), s('G','in'), s('G','glad'), '|', '"F"', s('A','a-'), s('G','do-'), s('F','ra-'), '|', s('F3','tion.'), '|'],
        ['"F"', s('F','Praise'), s('F','to'), s('c','the'), '|', s('A2','Lord,'), s('G','who'), '|', s('F','o\'er'), s('E','all'), s('D','things'), '|', '"C"', s('C','so'), s('D','won-'), s('E','drous-'), '|', '"F"', s('F2','ly'), s('F','reign-'), '|', s('F3','eth,'), '|'],
        ['"F"', s('F','Shel-'), s('F','ters'), s('c','thee'), '|', s('A2','un-'), s('G','der'), '|', s('F','His'), s('E','wings,'), s('D','yea,'), '|', '"C"', s('C','so'), s('D','gen-'), s('E','tly'), '|', '"F"', s('F2','sus-'), s('F','tain-'), '|', s('F3','eth!'), '|'],
        ['"C"', s('c','Hast'), s('c','thou'), s('c','not'), '|', '"Bb"', s('d3','seen'), '|', '"F"', s('A','how'), s('A','thy'), s('A','de-'), '|', '"C"', s('c3','sires'), '|', '"F"', s('c','e\'er'), s('B','have'), s('A','been'), '|'],
        ['"C"', s('G3','Gran-'), '|', s('G','ted'), s('G','in'), s('G','what'), '|', '"F"', s('A','He'), s('G','or-'), s('F','dain-'), '|', s('F3','eth?'), '|']
    ]
))

for s_data in songs:
    render_song(*s_data)

print("Done 21-30")

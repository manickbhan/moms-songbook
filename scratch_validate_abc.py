import sys
import re

def validate_abc(filepath):
    with open(filepath, 'r') as f:
        lines = f.read().splitlines()
    
    music_lines = []
    lyrics_lines = []
    
    x_count = 0
    t_count = 0
    k_count = 0
    
    for i, line in enumerate(lines):
        line = line.strip()
        if not line: continue
        if line.startswith('X:'): x_count += 1
        elif line.startswith('T:'): t_count += 1
        elif line.startswith('K:'): k_count += 1
        elif line.startswith('w:'):
            lyrics_lines.append(line[2:].strip())
        elif re.match(r'^[A-Z]:', line):
            pass # other headers
        else:
            music_lines.append(line)
            
    print(f"File: {filepath}")
    if x_count != 1: print("Error: X: header count is not 1")
    if t_count != 1: print("Error: T: header count is not 1")
    if k_count != 1: print("Error: K: header count is not 1")
    
    # Simple note counter
    # removes chords
    notes_per_line = []
    for line in music_lines:
        # remove chords
        line = re.sub(r'"[^"]*"', '', line)
        # count bar lines
        bars = line.count('|')
        # count notes (A-G, a-g, optionally followed by accidentals, numbers)
        # Actually in ABC a note could be a single letter, or tied. We'll do a simple count.
        # This is a bit complex. Let's just count alphabetic characters A-G a-g, ignoring rest 'z'.
        notes = len(re.findall(r'[a-gA-G](?![:])', line)) - line.count('z') - line.count('Z')
        notes_per_line.append(notes)
    
    # Syllable counter
    syllables_per_line = []
    for line in lyrics_lines:
        # words in w: are separated by space. 
        # A hyphen - is a separator (sometimes detached, sometimes attached)
        # Each separate token (word, -, _, *) is a note assignment.
        # But wait, in ABC `w: word word` assigns to notes.
        # Hyphens inside words `beau-ti-ful` means 3 notes.
        # Let's use a simpler heuristic for testing: 
        # Every contiguous run of non-space characters might have hyphens. 
        # Actually `w: ` splits by spaces. Then inside each token, `-` splits.
        syllables = 0
        i = 0
        while i < len(line):
            if line[i] == ' ' or line[i] == '|':
                i += 1
                continue
            if line[i] == '-' or line[i] == '_' or line[i] == '*':
                syllables += 1
                i += 1
                continue
            
            # read word part
            syllables += 1
            while i < len(line) and line[i] not in ' -_*|':
                i += 1
    
    print(f"Notes: {sum(notes_per_line)}")
    print(f"Syllables: {syllables}")

if __name__ == '__main__':
    validate_abc(sys.argv[1])

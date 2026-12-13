type Prop = 'punch' | 'apple' | 'banana' | 'scan' | 'book' | 'action' | 'echo' | 'letter' | 'eyes' | 'fire';
export type Move = {
  label: string;
  prop?: Prop;
  next?: string;
  concession?: string;
  counter?: string;
  comeback?: Move;
};
type Beat = { line: string; moves: [Move, Move, Move] };
type Fight = { portrait: number; name: string; beats: Record<string, Beat> };
const probe = (label: string, next: string, prop?: Prop): Move => ({ label, next, prop });
const score = (label: string, concession: string, next?: string, prop?: Prop): Move => ({
  label,
  concession,
  next,
  prop,
});
const miss = (label: string, counter: string, comeback?: Move, prop?: Prop): Move => ({
  label,
  counter,
  comeback,
  prop,
});
function beat(line: string, ...moves: Beat['moves']): Beat {
  return { line, moves };
}

// The reply, not the destination in the dialogue, determines who takes damage.
export function damage(move: Move) {
  if (move.counter) return 'player';
  if (move.concession) return 'opponent';
  return null;
}

export const fights: Fight[] = [
  {
    name: 'Descartes',
    portrait: 1,
    beats: {
      open: beat(
        'Mind and body are separate.',
        probe('Punch Descartes.', 'jaw', 'punch'),
        probe('Raise your hand.', 'hand'),
        probe('Where do they meet?', 'gland'),
      ),
      jaw: beat(
        'OW! My jaw!',
        probe('Which part felt that?', 'bridge'),
        probe('Can you move your hand?', 'hand'),
        probe('Where did the pain cross?', 'gland'),
      ),
      bridge: beat(
        'My mind felt it. My jaw took it.',
        miss(
          'So your mind has teeth.',
          'Does a toothache have teeth?',
          score('Does a thought need a soul?', 'I walked into that one.', 'doubt'),
        ),
        score('How did the hit cross over?', 'Through the pineal gland. Somehow.', 'doubt'),
        probe('What if the jaw goes numb?', 'numb'),
      ),
      numb: beat(
        'Numb jaw. No pain. Still two things.',
        probe('Where’s the connection?', 'gland'),
        miss('No pain means no mind.', 'I can still do geometry.'),
        score('Could a thought go numb?', 'Then my soul would need its nerves.', 'doubt'),
      ),
      hand: beat(
        'There. My mind moved my hand.',
        probe('Where did it push?', 'gland'),
        probe('Now stop your heartbeat.', 'pulse'),
        miss(
          'So your hand thinks.',
          'Does your pen write novels?',
          probe('Where do you grip the arm?', 'gland'),
        ),
      ),
      pulse: beat(
        'Some things run themselves.',
        miss('So the heart thinks.', 'Must every pump have a soul?'),
        score('Try saying no to a reflex.', 'I was about to. Automatically.', 'doubt'),
        probe('Where does choice kick in?', 'gland'),
      ),
      gland: beat(
        'They meet in the pineal gland.',
        score('Which side is the gland on?', 'Body. Ah. Same problem, smaller.', 'doubt'),
        score('Where is easy. How?', 'I hoped you’d settle for where.', 'doubt'),
        miss('Then it houses the mind.', 'A meeting place isn’t a home.'),
      ),
      doubt: beat(
        'I can doubt my body. My mind? Never.',
        miss('Could this be a dream?', 'Even in a dream, I’m thinking.', probe('Who’s thinking?', 'thinker')),
        probe('A masked man. Your tailor?', 'mask'),
        probe('What proves you exist?', 'thinker'),
      ),
      mask: beat(
        'I know my tailor. Him? I’m not sure.',
        score('Remove the mask.', 'My tailor! One man, two doubts.', 'machine', 'action'),
        miss('Then it can’t be him.', 'Since when does doubt decide?'),
        score('Does doubt make two men?', 'One man. Two ways to know him.', 'machine'),
      ),
      thinker: beat(
        'I think, therefore I am.',
        score('Where did “I” come from?', 'There’s thinking. The rest can wait.', 'machine'),
        miss('You don’t exist.', 'Who are you arguing with?'),
        score('Does that make you a soul?', 'It proves I exist. I got ambitious.', 'machine'),
      ),
      machine: beat(
        'A machine can move. Can it think?',
        probe('What test would it fail?', 'speech'),
        miss('Only if it can talk.', 'Must a silent man be mindless?'),
        miss('It moves. So it thinks.', 'Then my clock is a genius.'),
      ),
      speech: beat(
        'It could only repeat what it heard.',
        miss('Teach it more words.', 'A larger echo is still an echo.'),
        score('Ask it about your gland.', 'It asks which half is spirit. Oh.'),
        score('Ask it what it doubts.', '“Your test.” I never taught it that.'),
      ),
    },
  },
  {
    name: 'Mary',
    portrait: 2,
    beats: {
      open: beat(
        'I’ve lived in black and white.',
        probe('How much color theory?', 'facts'),
        miss('Read her a textbook.', 'Check the cover. I wrote it.', probe('Even brain scans?', 'prediction'), 'book'),
        probe('What’s in those books?', 'facts'),
      ),
      facts: beat(
        'Every physical fact. Try me.',
        probe('Show her a red apple.', 'apple', 'apple'),
        probe('Even your own brain?', 'prediction'),
        probe('Show her a blue banana.', 'banana', 'banana'),
      ),
      prediction: beat(
        'I can predict every nerve that fires.',
        miss('So you’ve seen red.', 'I predict rain. Am I wet?'),
        probe('Show her a red apple.', 'apple', 'apple'),
        probe('Show her a blue banana.', 'banana', 'banana'),
      ),
      banana: beat(
        'Blue! I recognize the nerve pattern.',
        probe('How did you know?', 'blue'),
        miss('Bananas are always yellow.', 'Even the green ones?'),
        score('Did blue surprise you?', 'I predicted blue. Not the fruit.', 'skill'),
      ),
      blue: beat(
        'My brain did what the theory said.',
        score('What did physics miss?', 'Your taste in practical jokes.', 'skill'),
        miss('You must have peeked.', 'Through a black and white keyhole?'),
        probe('Could you teach that?', 'page'),
      ),
      apple: beat(
        'Oh. THAT’s red. My books missed that.',
        probe('Add a page. What’s on it?', 'page'),
        score('Like “here” on a map?', 'Same map. Now I know where I am.', 'skill'),
        miss(
          'You knew the wavelength.',
          'I know the word “kiss” too.',
          score('Is a kiss a fact?', 'No. It’s something you do.', 'skill'),
        ),
      ),
      page: beat(
        'I keep drawing the fruit.',
        miss('Label it.', 'I knew the name yesterday.'),
        score('What fact did you add?', 'None I can state. I drew a sample.', 'skill'),
        score('Could I print it in gray?', 'Then we’d be back where I started.', 'skill'),
      ),
      skill: beat(
        'Now I can picture it with my eyes shut.',
        probe('Could you before?', 'practice'),
        miss('So nothing changed.', 'I just told you what changed.'),
        score('Can a book teach swimming?', 'I knew every stroke. Still sank.', 'gap'),
      ),
      practice: beat(
        'No. I had to see it first.',
        score('New fact or new skill?', 'I can do something new. Fair.', 'gap'),
        miss('Can ink make you see blue?', 'Blue ink can.'),
        score('Could you do that on paper?', 'No. I gained a knack, at least.', 'gap'),
      ),
      gap: beat(
        'My books left out the experience.',
        score('A recipe leaves out lunch.', 'And lunch is still physical.'),
        probe('What did the books miss?', 'state'),
        miss('Then physics is false.', 'One look and you quit science?'),
      ),
      state: beat(
        'The feeling itself.',
        miss('Feelings aren’t real.', 'Try telling that to a toothache.'),
        score('New fact or first taste?', 'I knew what would happen. Now it has.'),
        score('Does a map owe you rain?', 'No. A book needn’t turn my sky blue.'),
      ),
    },
  },
  {
    name: 'Nagel',
    portrait: 4,
    beats: {
      open: beat(
        'What’s it like to be a bat?',
        miss(
          'Hang upside down.',
          'That’s you upside down.',
          probe('What’s it hunting?', 'echo'),
          'action',
        ),
        probe('Play a moth’s echo.', 'dive', 'echo'),
        probe('Can a bat be fooled?', 'decoy', 'echo'),
      ),
      echo: beat(
        'An echo tells it where dinner is.',
        probe('Play a moth’s echo.', 'dive', 'echo'),
        miss('So it sees with its ears.', 'You slipped your eyes in there.'),
        probe('Can we fool it?', 'decoy', 'echo'),
      ),
      dive: beat(
        'It dives. Its thoughts are private.',
        miss('So now I’m a bat.', 'You’re a man with a recording.'),
        probe('Replay it. No moth.', 'decoy', 'echo'),
        probe('What did it expect?', 'dinner'),
      ),
      decoy: beat(
        'It hunts for the missing moth.',
        score('Missing? It expected one.', 'One belief. I grant you that.', 'pain'),
        miss('Now I know how it feels.', 'You know what it expected.'),
        score('What did it get wrong?', 'It expected a moth. I see your point.', 'pain'),
      ),
      dinner: beat(
        'A moth. Instead it got an echo.',
        score('So we know its mistake.', 'Fine. One belief from the outside.', 'pain'),
        miss('Then we know how it feels.', 'Does a menu tell you the taste?'),
        probe('Try it again. No moth.', 'decoy', 'echo'),
      ),
      pain: beat(
        'To know its pain you need its ears.',
        probe('Can you feel my pain?', 'painTest'),
        miss('I can imitate the sound.', 'I can imitate a kettle.'),
        miss('Then bats feel nothing.', 'My limits bind the bat?'),
      ),
      painTest: beat(
        'No. A wince tells me enough.',
        miss('Then my pain is private.', 'That was my point.'),
        score('Why demand more for bats?', 'I did change the rules midflight.', 'limit'),
        score('A wince counts. A dive?', 'Fair. Both are clues.', 'limit'),
      ),
      limit: beat(
        'I can’t imagine its point of view.',
        probe('Picture a fourth dimension.', 'math'),
        score('Whose limit did you find?', 'Mine. I haven’t tested science yet.'),
        miss('Then it has none.', 'Can you imagine being me?'),
      ),
      math: beat(
        'I can’t picture that either.',
        score('Should we cancel geometry?', 'Just my drawing class.'),
        miss('Then it’s impossible.', 'My pencil hardly sets the rules.'),
        score('Can you still describe it?', 'Yes. My equations can outfly me.'),
      ),
    },
  },
  {
    name: 'Searle',
    portrait: 5,
    beats: {
      open: beat(
        'I answer Chinese letters by rule.',
        probe('Do you speak Chinese?', 'room'),
        probe('Send a letter in Chinese.', 'letter', 'letter'),
        miss('So you speak Chinese.', 'My printer must be fluent too.'),
      ),
      letter: beat(
        'Perfect reply. I can’t read it.',
        miss('Then read it again.', 'Twice as baffled.'),
        probe('Who wrote the reply?', 'room'),
        probe('Does the room understand?', 'room'),
      ),
      room: beat(
        'I understand nothing. Nor does the room.',
        score('Does a neuron know English?', 'No. A whole brain does. Oh.', 'rules'),
        miss('But your answer was right.', 'So is a phrasebook.'),
        score('Does your pen know English?', 'No. But I do. Wrong part, then.', 'rules'),
      ),
      rules: beat(
        'The room can’t check its rules.',
        probe('Give the room eyes.', 'eyes', 'eyes'),
        miss('Add more rules.', 'More unchecked rules.'),
        probe('Test its fire safety rule.', 'fire', 'fire'),
      ),
      eyes: beat(
        'A camera can’t rewrite my manual.',
        miss('Then use a bigger camera.', 'A bigger view of the same mistake.'),
        probe('Show it a real flame.', 'fire', 'fire'),
        miss('Then it can read.', 'So can a barcode scanner.'),
      ),
      fire: beat(
        'The rule says “safe.” A lens melts.',
        score('Does it still say “safe”?', 'It wrote “danger.” Rule corrected.', 'simulation'),
        miss('Then it understands fire.', 'Does a burnt log?'),
        score('What checked the rule?', 'The flame. No dictionary needed.', 'simulation'),
      ),
      simulation: beat(
        'A simulated fire won’t burn you.',
        miss('Use a faster computer.', 'Now I’m cold twice as fast.'),
        score('Does simulated adding add?', 'Yes. Which kind is understanding?'),
        probe('Is thinking like burning?', 'compare'),
      ),
      compare: beat(
        'A model of a stomach can’t digest.',
        score('Can a chess program play?', 'Yes. Some simulations do the job.'),
        miss('Feed it a virtual lunch.', 'My real stomach still growls.'),
        score('Can a model of a sum add?', 'Yes. I picked the example that won.'),
      ),
    },
  },
  {
    name: 'Chalmers',
    portrait: 3,
    beats: {
      open: beat(
        'Your zombie twin. Same brain. No feeling.',
        probe('Does it report pain?', 'report'),
        probe('Punch the zombie.', 'ouch', 'punch'),
        probe('Scan its brain.', 'scan', 'scan'),
      ),
      scan: beat(
        'Identical. Down to the last atom.',
        probe('Does it report pain?', 'report'),
        score('Who checked the inside?', 'Nobody. I put that in by hand.', 'cause'),
        miss('Then it must feel pain.', 'That’s what you have to prove.'),
      ),
      report: beat(
        'It says pain is awful. Just like you.',
        probe('Does it think it feels?', 'belief'),
        miss('Then it’s lying.', 'A lie needs intent.', probe('Does it believe the lie?', 'belief')),
        probe('Why trust my report?', 'trust'),
      ),
      ouch: beat(
        'It yelled “OW!” Just like you.',
        miss('So it must feel pain.', 'A smoke alarm can scream.'),
        probe('Why trust my “OW”?', 'trust'),
        probe('Does it believe that cry?', 'belief'),
      ),
      belief: beat(
        'It’s convinced it feels pain.',
        score('What if I’m the zombie?', 'You’d ask exactly that.', 'cause'),
        probe('What could convince it?', 'proof'),
        miss('Give it a painkiller.', 'It says thanks. What did that prove?', undefined, 'action'),
      ),
      proof: beat(
        'No physical test could settle it.',
        score('So why trust my verdict?', 'I just ruled out my own test.', 'cause'),
        probe('Even from the inside?', 'trust'),
        miss('So zombies are impossible.', 'Untestable. Quite a different word.'),
      ),
      trust: beat(
        'You know from the inside.',
        score('My twin says that too.', 'My own book could be its testimony.', 'cause'),
        score('Would I notice a swap?', 'You’d both swear you were the real one.', 'cause'),
        miss('Then ask it.', 'Would you trust its answer?'),
      ),
      cause: beat(
        'Its brain makes it say “I feel pain.”',
        miss('Its words mean nothing.', 'It uses them exactly as you do.'),
        score('What makes me say it?', 'Your brain. Pain gets no say.', 'possible'),
        score('What work does pain do?', 'None for the report. That’s awkward.', 'possible'),
      ),
      possible: beat(
        'Still, I can imagine a zombie.',
        probe('Imagine a square circle.', 'circle'),
        probe('How do you know it can be?', 'proofOfPossibility'),
        miss('Then it exists.', 'Picture a unicorn. Now find one.'),
      ),
      proofOfPossibility: beat(
        'I can tell a consistent story.',
        miss('Stories are always false.', 'So much for your memoirs.'),
        score('Who checked the last page?', 'Nobody. I only wrote the premise.'),
        score('Did you prove it fits?', 'I assumed it. That’s the hard part.'),
      ),
      circle: beat(
        'A square circle is a contradiction.',
        miss('Draw one.', 'A bad sketch proves nothing.'),
        score('Prove your twin isn’t one.', 'Possible in words. In worlds? Harder.'),
        score('What makes yours possible?', 'I owe you more than a picture.'),
      ),
    },
  },
];

type Prop = 'punch' | 'apple' | 'banana' | 'scan' | 'book' | 'action';
export type Move = {
  label: string;
  prop?: Prop;
  next?: string;
  concession?: string;
  counter?: string;
  comeback?: Move;
};
type Beat = { line: string; moves: [Move, Move, Move] };
type Fight = { name: string; beats: Record<string, Beat> };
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
        score('You just asked one.', 'Then I owe my clock an apology.'),
      ),
      speech: beat(
        'It could only repeat what it heard.',
        miss('Teach it more words.', 'A larger echo is still an echo.'),
        score('Ask it a new question.', 'It just asked me one.'),
        score('Did you invent those words?', 'No. Just the order. Ah.'),
      ),
    },
  },
  {
    name: 'Mary',
    beats: {
      open: beat(
        'I know color physics. Never seen color.',
        probe('Show her a red apple.', 'apple', 'apple'),
        probe('Can you predict red?', 'predict'),
        probe('Show her a blue banana.', 'banana', 'banana'),
      ),
      predict: beat(
        'I know exactly how I’ll react.',
        miss(
          'Read her a textbook.',
          'Check the cover. I wrote it.',
          probe('Test her with an apple.', 'apple', 'apple'),
          'book',
        ),
        probe('Show her a red apple.', 'apple', 'apple'),
        probe('Show her a blue banana.', 'banana', 'banana'),
      ),
      banana: beat(
        'Blue! Nice try. Bananas are yellow.',
        probe('How did you know?', 'blue'),
        miss('Bananas define yellow.', 'Even the green ones?'),
        score('Did blue surprise you?', 'I knew blue. I didn’t expect fruit.', 'skill'),
      ),
      blue: beat(
        'My brain did what the theory said.',
        score('What did physics miss?', 'Your taste in practical jokes.', 'skill'),
        miss('So you’ve seen blue.', 'I predicted rain. Am I wet?'),
        score('Could you spot my trick?', 'Yes. On my very first try.', 'skill'),
      ),
      apple: beat(
        'THAT’s red! I learned something.',
        probe('A fact or a skill?', 'ability'),
        score('Like “here” on a map?', 'Same map. Now I know where I am.', 'skill'),
        miss(
          'You knew the wavelength.',
          'I know the word “kiss” too.',
          score('Is a kiss a fact?', 'No. It’s something you do.', 'skill'),
        ),
      ),
      ability: beat(
        'I know what red looks like.',
        miss('Then name it.', 'Red. I could do that yesterday.'),
        score('What sentence did you add?', 'I keep pointing at the apple.', 'skill'),
        score('Could you teach it in ink?', 'I’d have to show you.', 'skill'),
      ),
      skill: beat(
        'But now I can picture the color.',
        score('Is picturing it a skill?', 'Yes. Knowing how, not knowing that.', 'gap'),
        miss('So nothing changed.', 'Yesterday I couldn’t picture it.'),
        score('Like knowing how to swim?', 'I did just get in the water.', 'gap'),
      ),
      gap: beat(
        'My books left out the experience.',
        score('A recipe leaves out lunch.', 'And lunch is still physical.'),
        probe('What did the books miss?', 'state'),
        miss('Then physics is false.', 'Does a dry map disprove the sea?'),
      ),
      state: beat(
        'The feeling itself.',
        miss('Feelings aren’t real.', 'Try telling that to a toothache.'),
        score('New fact or first taste?', 'I knew what would happen. Now it has.'),
        score('Can a map get wet for you?', 'I confused a description with the event.'),
      ),
    },
  },
  {
    name: 'Chalmers',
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
        score('My twin says that too.', 'It could write my whole book.', 'cause'),
        score('Would I notice a swap?', 'You’d both swear you were the real one.', 'cause'),
        miss('Then ask it.', 'Would you trust its answer?'),
      ),
      cause: beat(
        'Its brain makes it say “I feel pain.”',
        miss('Its words mean nothing.', 'It uses them exactly as you do.'),
        score('What makes me say it?', 'Your brain. I see the trap.', 'possible'),
        score('What work does pain do?', 'None for the report. That’s awkward.', 'possible'),
      ),
      possible: beat(
        'Still, I can imagine a zombie.',
        probe('Imagine a square circle.', 'circle'),
        score('Can you picture the lack?', 'Only the outside. I take your point.'),
        miss('Then it exists.', 'Picture a unicorn. Now find one.'),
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

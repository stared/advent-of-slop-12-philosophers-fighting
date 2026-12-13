// Named destinations let two arguments converge without forcing the same punchline.
export type Prop = 'punch' | 'apple' | 'banana' | 'scan' | 'book' | 'light' | 'action';
export type Move = {
  label: string;
  prop?: Prop;
  next?: string;
  ending?: string;
  counter?: string;
  setup?: boolean;
  comeback?: Move;
};
type Beat = { line: string; moves: [Move, Move, Move] };
type Fight = { name: string; beats: Record<string, Beat> };
const hit = (label: string, next: string, prop?: Prop): Move => ({ label, next, prop });
const probe = (label: string, next: string, prop?: Prop): Move => ({ label, next, prop, setup: true });
const finish = (label: string, ending: string): Move => ({ label, ending });
// A rebuttal costs a heart. Some open a new move in the spent slot.
const miss = (label: string, counter: string, prop?: Prop): Move => ({ label, counter, prop });
const parry = (label: string, counter: string, comeback: Move, prop?: Prop): Move => ({
  label,
  counter,
  comeback,
  prop,
});
function beat(line: string, ...moves: Beat['moves']): Beat {
  return { line, moves };
}

export const fights: Fight[] = [
  {
    name: 'Descartes',
    beats: {
      open: beat(
        'Mind and body are separate.',
        hit('Punch Descartes.', 'jaw', 'punch'),
        hit('Raise your hand.', 'hand'),
        hit('How do you know?', 'doubt'),
      ),
      jaw: beat(
        'OW! My jaw!',
        parry('Punch again.', 'Same argument. Other cheek.', hit('Who felt both?', 'bridge'), 'punch'),
        hit('Which part felt that?', 'bridge'),
        probe('Still hurt if I miss?', 'flinch'),
      ),
      flinch: beat(
        'I flinched before you hit me.',
        hit('Who ordered the flinch?', 'reflex'),
        miss('Fear proves a soul.', 'A knee jerks too. Two souls?'),
        hit('Where did fear meet flesh?', 'gland'),
      ),
      hand: beat(
        'There. My mind moved my hand.',
        hit('Where did it push?', 'gland'),
        probe('Now stop your heartbeat.', 'pulse'),
        parry(
          'So your hand thinks.',
          'Does your pen write novels?',
          hit('Where do you grip the arm?', 'gland'),
        ),
      ),
      pulse: beat(
        'Some things run themselves.',
        miss('So it has its own mind.', 'Must every pump have a soul?'),
        hit('Could thinking run itself?', 'machine'),
        hit('What about a flinch?', 'reflex'),
      ),
      doubt: beat(
        'I can doubt my body. My mind? Never.',
        probe('Could this be a dream?', 'dream'),
        hit('A masked man. Your tailor?', 'mask'),
        parry('Then stop thinking.', 'I tried. That was a thought.', hit('Who had it?', 'thinker')),
      ),
      dream: beat(
        'Even in a dream, I’m thinking.',
        hit('Thinking proves a thinker?', 'thinker'),
        miss('Wake up!', 'You first.'),
        hit('Could a brain dream this?', 'machine'),
      ),
      bridge: beat(
        'My mind felt it. My jaw took it.',
        parry(
          'So your mind has teeth.',
          'Does a toothache have teeth?',
          finish('Does a thought need a soul?', 'I walked right into that one.'),
        ),
        finish('How did the hit cross over?', 'Through the pineal gland. Somehow.'),
        probe('What if the jaw goes numb?', 'numb'),
      ),
      numb: beat(
        'Numb jaw. No pain. Still two things.',
        finish('Where’s the connection?', 'The gland. That names it, I suppose.'),
        miss('No pain means no mind.', 'I can still do geometry.'),
        finish('Could a thought go numb?', 'That would put my soul on thin ice.'),
      ),
      gland: beat(
        'They meet in the pineal gland.',
        finish('Which side is the gland on?', 'Body. Ah. Same problem, smaller.'),
        finish('Where is easy. How?', 'I was hoping you’d settle for where.'),
        miss('Then it houses the mind.', 'A meeting place isn’t a home.'),
      ),
      reflex: beat(
        'A reflex needs no mind.',
        miss('So you felt nothing.', 'The flinch was free. The pain wasn’t.'),
        finish('Try that with speech.', 'I was about to say no. Automatically.'),
        finish('How much else runs solo?', 'You’re coming for my job, aren’t you?'),
      ),
      machine: beat(
        'A machine can move. Can it think?',
        finish('What test would it fail?', 'I’d ask it that. Wait.'),
        miss('Only if it can talk.', 'Must a silent man be mindless?'),
        finish('You just asked one.', 'Then I owe my clock an apology.'),
      ),
      mask: beat(
        'I know my tailor. Him? I’m not sure.',
        parry(
          'Remove the mask.',
          'My tailor! I still owe him money.',
          finish('One debt or two?', 'One. Please don’t tell him otherwise.'),
          'action',
        ),
        finish('Does doubt make two men?', 'One man. Two ways to know him.'),
        finish('Now try that with a brain.', 'Different doubts. Maybe one thing.'),
      ),
      thinker: beat(
        'Of course! I think, therefore I am.',
        finish('Where did “I” come from?', 'There’s thinking. The rest can wait.'),
        miss('You don’t exist.', 'Who are you arguing with?'),
        finish('Does that make you a soul?', 'It proves I exist. I got ambitious.'),
      ),
    },
  },
  {
    name: 'Mary',
    beats: {
      open: beat(
        'I know color physics. Never seen color.',
        probe('Even your own brain?', 'brain'),
        hit('Not even a sunset?', 'room'),
        hit('Show her a blue banana.', 'banana', 'banana'),
      ),
      brain: beat(
        'Every neuron. Every last spark.',
        hit('Predict your first red.', 'predict'),
        parry(
          'Read her a textbook.',
          'Check the cover. I wrote it.',
          hit('What’s on the last page?', 'lastPage'),
          'book',
        ),
        hit('What’s your lab like?', 'room'),
      ),
      lastPage: beat(
        'A diagram of my first glimpse of red.',
        hit('Show her a red apple.', 'prediction', 'apple'),
        miss('Then you’ve seen red.', 'The diagram is in pencil.'),
        hit('Show her a blue banana.', 'blue', 'banana'),
      ),
      room: beat(
        'Only black and white. All my life.',
        hit('Show her a red apple.', 'apple', 'apple'),
        hit('Show her a blue banana.', 'blue', 'banana'),
        miss('Turn up the brightness.', 'Now it’s VERY white.', 'light'),
      ),
      predict: beat(
        'I know exactly how I’ll react.',
        miss('Then act surprised.', 'I predicted you’d say that.'),
        hit('Show her a red apple.', 'prediction', 'apple'),
        hit('Show her a blue banana.', 'blue', 'banana'),
      ),
      banana: beat(
        'Blue! Nice try. Bananas are yellow.',
        hit('How did you know?', 'blue'),
        miss('Bananas define yellow.', 'Even the green ones?'),
        hit('But did blue surprise you?', 'surprise'),
      ),
      apple: beat(
        'THAT’s red! I learned something.',
        probe('A fact or a new skill?', 'skill'),
        finish('Like “here” on a map?', 'Same map. Now I know where I am.'),
        parry(
          'You knew the wavelength.',
          'I know the word “kiss” too.',
          finish('Is a kiss a fact?', 'Point taken. Some things you do.'),
        ),
      ),
      skill: beat(
        'I can pick out red. I also know red.',
        miss('Then name it.', 'Red. I could do that yesterday.'),
        finish('What sentence did you add?', 'I keep pointing at the apple.'),
        finish('Like knowing how to swim?', 'I did just get in the water.'),
      ),
      prediction: beat(
        'Just as predicted. Still new to me.',
        miss('Then nothing changed.', 'Yesterday I couldn’t picture it.'),
        finish('A recipe isn’t a meal.', 'Same ingredients. First bite.'),
        finish('New fact or first taste?', 'I knew what would happen. Now it has.'),
      ),
      blue: beat(
        'I knew which brain state meant blue.',
        finish('So you could predict it?', 'Yes. You owe me a yellow banana.'),
        miss('You just guessed.', 'Guessing takes less homework.'),
        finish('Did you learn a new fact?', 'I caught your trick on the first try.'),
      ),
      surprise: beat(
        'I knew blue. I didn’t expect fruit.',
        miss('Surprise beats physics.', 'Surprise beats my expectations.'),
        finish('So the surprise was edible.', 'Yes. Your banana, not your universe.'),
        finish('What did physics miss?', 'Your taste in practical jokes.'),
      ),
    },
  },
  {
    name: 'Chalmers',
    beats: {
      open: beat(
        'Your zombie twin. Same brain. No feeling.',
        hit('Does it report pain?', 'report'),
        hit('Punch the zombie.', 'ouch', 'punch'),
        probe('Scan its brain.', 'scan', 'scan'),
      ),
      scan: beat(
        'Identical. Down to the last atom.',
        hit('Scan it during a thought.', 'thought', 'scan'),
        hit('Who checked the inside?', 'stipulate'),
        miss('Check its pulse.', 'Same pulse. Even the skipped beat.', 'action'),
      ),
      report: beat(
        'It says pain is awful. Just like you.',
        hit('Does it think it feels?', 'belief'),
        parry(
          'Then it’s lying.',
          'A lie needs intent. Does it have any?',
          hit('Does it believe the lie?', 'belief'),
        ),
        hit('Why does it say that?', 'cause'),
      ),
      ouch: beat(
        'It yelled “OW!” Just like you.',
        parry('Punch harder.', 'A louder “OW!” Same problem.', hit('What made it louder?', 'cause'), 'punch'),
        hit('Why trust my “OW”?', 'trust'),
        hit('Does it believe that cry?', 'belief'),
      ),
      thought: beat(
        'Same scan. Same thought. No feeling.',
        miss('Must be a broken scanner.', 'You built it.'),
        hit('What explains its report?', 'cause'),
        hit('How could you ever tell?', 'trust'),
      ),
      stipulate: beat(
        'I defined it that way. Just imagine it.',
        hit('Imagine a square circle.', 'possible'),
        hit('How do I know I’m real?', 'trust'),
        miss('If I can, it exists.', 'Picture a unicorn. Now find one.'),
      ),
      belief: beat(
        'It’s convinced it feels pain.',
        probe('What could convince it?', 'proof'),
        finish('What if I’m the zombie?', 'You’d ask exactly that.'),
        miss('Give it a painkiller.', 'It says thanks. Now what?', 'action'),
      ),
      proof: beat(
        'No physical test could settle it.',
        finish('So why trust my verdict?', 'I may have just disqualified myself.'),
        finish('Even from the inside?', 'Its inner speech matches yours too.'),
        miss('So zombies are impossible.', 'Untestable. Quite a different word.'),
      ),
      cause: beat(
        'Its brain makes it say “I feel pain.”',
        miss('Teach it a new line.', 'It’s already learned yours.', 'action'),
        finish('What makes me say it?', 'Your brain. I see the trap.'),
        finish('What work does pain do?', 'None for the report. That’s awkward.'),
      ),
      trust: beat(
        'You know from the inside.',
        finish('My twin says that too.', 'And it can write my whole book.'),
        finish('Would I notice a swap?', 'You’d both swear you were the real one.'),
        parry(
          'I have a better beard.',
          'Identical. Even the crumbs.',
          finish('Which one enjoyed lunch?', 'I can’t tell. You both tipped.'),
        ),
      ),
      possible: beat(
        'A square circle is a contradiction.',
        miss('Draw one.', 'A bad sketch proves nothing.'),
        finish('Can you picture my twin?', 'Only the outside. I take your point.'),
        finish('Prove your twin isn’t one.', 'Possible in words. In worlds? Harder.'),
      ),
    },
  },
];

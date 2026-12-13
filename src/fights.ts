type Prop = 'punch' | 'apple' | 'banana' | 'scan' | 'book' | 'action' | 'echo' | 'letter' | 'fire';
type Exchange = { label: string; reply: string; prop?: Prop };
export type Move = Exchange & ({ target: 'opponent'; next?: string } | { target: 'player'; next?: never });
type Beat = { line: string; moves: [Move, Move, Move] };
type Fight = { portrait: number; name: string; beats: Record<string, Beat> };
const score = (label: string, reply: string, next?: string, prop?: Prop): Move => ({
  label,
  reply,
  target: 'opponent',
  next,
  prop,
});
const miss = (label: string, reply: string, prop?: Prop): Move => ({
  label,
  reply,
  target: 'player',
  prop,
});
function beat(line: string, ...moves: Beat['moves']): Beat {
  return { line, moves };
}

export const fights: Fight[] = [
  {
    name: 'Descartes',
    portrait: 1,
    beats: {
      open: beat(
        'Mind and body are separate.',
        score('Punch Descartes.', 'OW! My jaw!', 'gland', 'punch'),
        miss('Then your hand thinks.', 'Does your pen write novels?'),
        score('How does a thought push?', 'No force. No contact. No idea.', 'doubt'),
      ),
      doubt: beat(
        'I can doubt my body. My mind? Never.',
        miss('Could this be a dream?', 'Even in a dream, I’m thinking.'),
        score('Doubt makes two things?', 'One man can wear two masks.', 'thinker'),
        miss('So you have no body.', 'Doubt isn’t disproof.'),
      ),
      gland: beat(
        'They meet in the pineal gland.',
        score('Which side is the gland on?', 'Body. Ah. Same problem, smaller.', 'thinker'),
        score('Where is easy. How?', 'I hoped you’d settle for where.', 'speech'),
        miss('Then it houses the mind.', 'A meeting place isn’t a home.'),
      ),
      thinker: beat(
        'I think, therefore I am.',
        score('Where did “I” come from?', 'There’s thinking. The rest can wait.'),
        miss('You don’t exist.', 'Who are you arguing with?'),
        score('Does that make you a soul?', 'It proves I exist. I got ambitious.'),
      ),
      speech: beat(
        'A machine can only repeat what it hears.',
        miss('Teach it more words.', 'A larger echo is still an echo.'),
        miss('My clock can tell time.', 'Ask it why you’re late.'),
        score('Ask it what it doubts.', '“Your test.” I never taught it that.'),
      ),
    },
  },
  {
    name: 'Mary',
    portrait: 2,
    beats: {
      open: beat(
        'I know color physics. I’ve only seen gray.',
        score('Show her a red apple.', 'Oh. THAT’s red. I couldn’t picture it.', 'skill', 'apple'),
        miss('Read her a textbook.', 'Check the cover. I wrote it.', 'book'),
        score('Show her a blue banana.', 'Yellow! Wait. Blue. I trusted the fruit.', 'expect', 'banana'),
      ),
      expect: beat(
        'I knew every nerve that would fire.',
        miss('So you’d seen blue.', 'I predict rain. Am I wet?'),
        score('Then why say yellow?', 'I predicted the brain. Wrong banana.', 'gap'),
        miss('Bananas are always yellow.', 'Even the green ones?'),
      ),
      skill: beat(
        'Now I can picture red with my eyes shut.',
        miss('You knew the wavelength.', 'I know the word “kiss” too.'),
        miss('So nothing changed.', 'I just told you what changed.'),
        score('New fact or new skill?', 'A skill, at least. I can do it now.', 'gap'),
      ),
      gap: beat(
        'My books left out the experience.',
        score('A recipe leaves out lunch.', 'And lunch is still physical.'),
        miss('Feelings aren’t real.', 'Try telling that to a toothache.'),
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
        miss('Hang upside down.', 'That’s you upside down.', 'action'),
        score('What’s it like to be me?', 'I can’t even do the easy one.', 'pain'),
        miss('It sees with its ears.', 'You slipped your eyes in there.'),
      ),
      pain: beat(
        'I can read your face. A bat? Impossible.',
        score('Play a fake moth’s echo.', 'It expects a moth. I just read a bat.', 'limit', 'echo'),
        miss('I can imitate a bat.', 'I can imitate a kettle.'),
        score('Does a bat have to smile?', 'No. A flinch works across species.', 'math'),
      ),
      limit: beat(
        'I can’t imagine its point of view.',
        miss('Then it has none.', 'Can you imagine being me?'),
        score('Whose limit did you find?', 'Mine. I haven’t tested science yet.'),
        miss('So bats are impossible.', 'One is right behind you.'),
      ),
      math: beat(
        'How can I study what I can’t picture?',
        score('Cancel higher geometry?', 'Just my drawing class.'),
        miss('Draw a better bat.', 'Which pencil draws a point of view?'),
        score('Picture four dimensions.', 'I can’t. But I can do the math.'),
      ),
    },
  },
  {
    name: 'Searle',
    portrait: 5,
    beats: {
      open: beat(
        'I answer Chinese by rule. I can’t read it.',
        miss('Send a harder letter.', 'More copying. Still no Chinese.', 'letter'),
        miss('Your replies are perfect.', 'So are the ones in my phrasebook.'),
        score('Does a neuron know English?', 'No. A whole brain does. Oh.', 'rules'),
      ),
      rules: beat(
        'The room can’t check its rules.',
        score(
          'Test its fire safety rule.',
          'It crossed out “safe” as the lens melted.',
          'simulation',
          'fire',
        ),
        miss('Add more rules.', 'More unchecked rules.'),
        miss('Give it a dictionary.', 'Chinese to Chinese. Thanks.'),
      ),
      simulation: beat(
        'A simulated fire won’t burn you.',
        miss('Use a faster computer.', 'Now I’m cold twice as fast.'),
        score('Does simulated adding add?', 'Yes. Which kind is understanding?'),
        score('Can a chess program play?', 'Yes. Some simulations do the job.'),
      ),
    },
  },
  {
    name: 'Chalmers',
    portrait: 3,
    beats: {
      open: beat(
        'Your zombie twin. Same brain. No feeling.',
        score('Who checked the inside?', 'Nobody. I put that in by hand.', 'cause'),
        miss('Punch the zombie.', 'It screams. So does a smoke alarm.', 'punch'),
        miss('Scan for the difference.', 'Same brain. Remember?', 'scan'),
      ),
      cause: beat(
        'Its brain makes it say “I feel pain.”',
        miss('Then it’s lying.', 'A lie needs intent.'),
        score('What makes me say it?', 'Your brain. Pain gets no say.', 'possible'),
        score('Could it write your book?', 'Every word. Even the bit about pain.', 'story'),
      ),
      possible: beat(
        'Still, I can imagine a zombie.',
        miss('Draw one.', 'It looks exactly like you.'),
        score('Does that make it possible?', 'I owe you more than a picture.'),
        miss('Then it exists.', 'Picture a unicorn. Now find one.'),
      ),
      story: beat(
        'I can tell a consistent story.',
        miss('Stories are always false.', 'So much for your memoirs.'),
        miss('Then zombies exist.', 'Picture a unicorn. Now find one.'),
        score('Did you check every page?', 'I wrote “no feeling” on page one.'),
      ),
    },
  },
];

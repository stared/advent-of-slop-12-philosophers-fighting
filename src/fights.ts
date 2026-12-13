type Prop = 'punch' | 'apple' | 'scan' | 'banana' | 'echo' | 'letter';
export type Move = {
  label: string;
  reply: string;
  target: 'player' | 'opponent';
  next?: string;
  prop?: Prop;
  finisher?: string;
};
type Fight = { name: string; portrait: number; opening: string; beats: Record<string, [Move, Move]> };
const hit = (label: string, reply: string, next: string, prop?: Prop): Move => ({
  label,
  reply,
  target: 'opponent',
  next,
  prop,
});
const finish = (label: string, reply: string, finisher: string): Move => ({
  label,
  reply,
  finisher,
  target: 'opponent',
});
const counter = (label: string, reply: string, next?: string, prop?: Prop): Move => ({
  label,
  reply,
  target: 'player',
  next,
  prop,
});

// Each reply is also the prompt for the next pair of choices.
export const fights: Fight[] = [
  {
    name: 'Descartes',
    portrait: 1,
    opening: 'My mind has no shape. Yet it moves my hand.',
    beats: {
      open: [
        counter(
          'Punch him. A mind can’t feel a fist.',
          'Ow! Of course I feel it. Mind and body are joined.',
          'union',
          'punch',
        ),
        hit(
          'How does a shapeless thing push?',
          'A mind isn’t a billiard ball. It’s united with the body.',
          'unionType',
        ),
      ],
      unionType: [
        hit(
          '“United” names the link. How does it work?',
          'I take that power as basic. I know it whenever I move.',
          'basic',
        ),
        counter(
          'Then your mind must have a shape.',
          'Joining a hand to a mind gives the mind no fingers.',
          'contact',
        ),
      ],
      union: [
        counter(
          'Then your jaw does the thinking.',
          'My jaw took the blow. I felt it. There’s a difference.',
          'jaw',
        ),
        hit(
          'How does the blow reach a mind?',
          'My nerves carry it to the brain. There the mind feels it.',
          'contact',
        ),
      ],
      basic: [
        counter(
          'Anything basic must be physical.',
          'Must it? You’ve assumed what you came to prove.',
          'basicAgain',
        ),
        finish(
          'Why can’t willing be something brains do?',
          'A brain has size and shape. How do those add up to a thought?',
          'A clock has size and shape. You left out how the parts work.',
        ),
      ],
      basicAgain: [
        finish(
          'What can a mind do that a machine can’t?',
          'Answer a fresh question. Try that with a clock.',
          'That’s a test of your clock. Let me pick the machine.',
        ),
        counter('A machine can parrot your words.', 'A machine can mimic speech. Could it reason?', 'reason'),
      ],
      contact: [
        hit(
          'Follow the signal. Where does physics stop?',
          'I can trace the motion to the pineal gland. There the mind acts.',
          'gland',
        ),
        counter(
          'Then joined means identical.',
          'I can join my hands. How many hands do I have now?',
          'hands',
        ),
      ],
      jaw: [
        hit(
          'Does pain tell you which part feels it?',
          'It can mislead me. A man can feel pain in a missing foot.',
          'distinct',
        ),
        counter(
          'Pain is always right where it hurts.',
          'A man can feel pain in a foot he’s lost. Where is that foot?',
        ),
      ],
      gland: [
        counter('So the gland itself thinks.', 'The gland is flesh. I say the mind moves it.', 'motion'),
        finish(
          'You’ve moved the puzzle into a gland.',
          'True. The gland gives you a place. It doesn’t explain the union.',
          'The gland is still body. How does the mind move that?',
        ),
      ],
      hands: [
        hit(
          'Two. I can see what connects them.',
          'You want to see a mind at work? Watch what the hands do.',
          'prediction',
        ),
        counter('One. They move together.', 'Then every dancing couple is one person.'),
      ],
      distinct: [
        counter(
          'Then the pain itself is imaginary.',
          'I can doubt where it hurts without doubting that it hurts.',
        ),
        hit(
          'Then feeling pain can’t reveal its cause.',
          'True. Even when I choose to move, I feel no machinery.',
          'agency',
        ),
      ],
      motion: [
        counter('So we could weigh the mind there.', 'You’d weigh the gland. Thought takes up no space.'),
        finish(
          'Which way does the gland move?',
          'That depends on what I will my body to do.',
          'Give me one motion the brain alone couldn’t produce.',
        ),
      ],
      reason: [
        finish(
          'Let it find the flaw in your argument.',
          'It might be built to answer that one objection.',
          'Then change the subject. Let’s see who keeps up.',
        ),
        counter('It sounds clever. That’s enough.', 'A parrot can say “I think” too.'),
      ],
      agency: [
        finish(
          'You feel the choice. Why add a soul?',
          'A machine moves. It doesn’t choose.',
          'What would it have to do for you to call it a choice?',
        ),
        counter('If you can’t feel it, it isn’t there.', 'Can you feel your liver at work?'),
      ],
      prediction: [
        finish(
          'Which act needs more than machinery?',
          'Speech. No machine could follow every twist of this debate.',
          'What makes you so certain no machine could do it?',
        ),
        counter(
          'A mechanical reflex rules out a soul.',
          'I grant you the reflex. Try explaining this reply.',
        ),
      ],
    },
  },
  {
    name: 'Mary',
    portrait: 2,
    opening: 'I’ve only seen gray. I know every physical fact about color.',
    beats: {
      open: [
        hit(
          'Bet she’ll spot the trick. Show a blue banana.',
          'Blue! I knew the exact effect blue would have on my brain.',
          'blue',
          'banana',
        ),
        counter(
          'Show her red. She’ll learn nothing.',
          'Oh. THAT’s red. Now I know what seeing it is like.',
          'red',
          'apple',
        ),
      ],
      blue: [
        counter('You must have peeked.', 'You gave me every physical fact. That includes my brain.', 'brain'),
        hit(
          'Your prediction beat my trick.',
          'I predicted my reaction. Is that the same as seeing blue?',
          'predict',
        ),
      ],
      red: [
        hit(
          'Same fact, seen from a new angle?',
          'I knew the brain state. Now I know it from the inside.',
          'brain',
        ),
        counter('But you knew the wavelength.', 'I know the physics of a kiss. Have I been kissed?', 'kiss'),
      ],
      predict: [
        finish(
          'No. A recipe needn’t feed you either.',
          'No. But the first bite might still teach you something.',
          'A new taste, certainly. Which fact did the recipe leave out?',
        ),
        counter(
          'Yes. Prediction is experience.',
          'I can predict a headache. Do I need aspirin now?',
          'headache',
        ),
      ],
      headache: [
        counter(
          'Yes. Knowing pain must hurt.',
          'My books never hurt me. I still say the pain taught me something.',
          'ache',
        ),
        finish(
          'Getting a headache isn’t learning a fact.',
          'Agreed. But my first one taught me what the pain was like.',
          'What did it teach you that you couldn’t predict?',
        ),
      ],
      brain: [
        counter('So nothing changed.', 'I can picture the color now. I couldn’t do that before.', 'picture'),
        hit(
          'Can you bring the color back at will?',
          'I can picture it with my eyes shut. Is that all?',
          'recognize',
        ),
      ],
      kiss: [
        counter('If you know enough physics, yes.', 'Then spare me the date. I’ll take a library card.'),
        hit(
          'A first kiss is an event. What fact is new?',
          'Take red. I can picture it now. I know how it looks.',
          'picture',
        ),
      ],
      recognize: [
        finish(
          'That’s a skill. What fact did you learn?',
          'I learned that this is what other people have been seeing.',
          'How did seeing it tell you what anyone else sees?',
        ),
        counter(
          'You knew the name all along.',
          'I could name the color. I’d never had the experience.',
          'name',
        ),
      ],
      picture: [
        hit(
          'You gained a skill, like learning to swim.',
          'A skill, yes. But I also learned how the color looks.',
          'experience',
        ),
        counter(
          'Then you lacked a physical fact.',
          'Every physical fact was in the room. That was the deal.',
        ),
      ],
      ache: [
        finish(
          'Did you learn a fact or suffer an event?',
          'Both. Now I know what a headache feels like.',
          'Which of your predictions could you improve with that knowledge?',
        ),
        counter('Then pain isn’t physical.', 'You owe me the argument. You just repeated the conclusion.'),
      ],
      name: [
        counter('If you can’t name it, it isn’t real.', 'I had a toothache long before I knew the word.'),
        finish(
          'Could you describe it to your former self?',
          'I’d have to show her the color.',
          'Then you’d give her an experience. Which fact did you add?',
        ),
      ],
      experience: [
        counter(
          'Then the physics books were wrong.',
          'Every page could be true and the book still incomplete.',
        ),
        finish(
          'What rules out one fact learned two ways?',
          'I’d have to show you what my old description left out.',
          'Show me a gap in the facts. I grant you the first look.',
        ),
      ],
    },
  },
  {
    name: 'Nagel',
    portrait: 4,
    opening: 'What’s it like to be a bat? A diagram of its ears won’t tell you.',
    beats: {
      open: [
        counter('I’d hang upside down.', 'That’s what it’s like for you to hang upside down.', 'human'),
        hit(
          'What if I learned to navigate by echo?',
          'You might get closer. You’d still be a human using echoes.',
          'learn',
        ),
      ],
      learn: [
        hit(
          'Why can’t we describe that new sense?',
          'Describe the world as it sounds to a bat. How would you start?',
          'describe',
        ),
        counter(
          'Then I’d know exactly how a bat feels.',
          'Would a bat with glasses know what it’s like to read?',
          'difference',
        ),
      ],
      human: [
        hit(
          'Its mistakes could tell us what it hears.',
          'Yes. Fool it with an echo. What will that tell you?',
          'difference',
        ),
        counter(
          'I’ll flap my arms too.',
          'A finer impression of a bat. Whose experience is it?',
          'imitation',
        ),
      ],
      describe: [
        counter(
          'Just draw the sound waves.',
          'A graph shows the waves. Where does it show the feeling?',
          'graph',
        ),
        finish(
          'Test which echoes it mistakes for a moth.',
          'That could capture part of its point of view. What about the rest?',
          'One test at a time. We’ve already got a piece of it.',
        ),
      ],
      graph: [
        finish(
          'Test which echoes sound alike to the bat.',
          'That would tell us something about how its world appears.',
          'Good. We can study a point of view without borrowing it.',
        ),
        counter(
          'The tallest peak is the feeling.',
          'That’s the loudest sound. What would a better map show?',
          'waves',
        ),
      ],
      difference: [
        counter(
          'Play an echo. I’ll hear what it hears.',
          'The same sound reaches very different ears.',
          'ears',
          'echo',
        ),
        hit(
          'Can we map what sounds alike to the bat?',
          'Yes. We can chart which echoes it confuses.',
          'mapEcho',
        ),
      ],
      imitation: [
        hit(
          'Mine. Can I train my hearing to get closer?',
          'Perhaps. Our senses needn’t be a perfect match to learn.',
          'ears',
        ),
        counter('The bat’s. I copied every move.', 'An actor can play a blind man without losing his sight.'),
      ],
      mapEcho: [
        finish(
          'So we can map the world as it hears it.',
          'A start on its point of view. Can we capture the rest?',
          'Name one difference it makes to the bat. We’ll map that too.',
        ),
        counter('So I’ve felt its sonar.', 'Which echo did you feel while reading the map?', 'reading'),
      ],
      ears: [
        counter('Then just turn up the volume.', 'Louder human hearing is still human hearing.'),
        hit('Compare my mistakes with the bat’s.', 'We can map which sounds each of you confuses.', 'map'),
      ],
      waves: [
        finish(
          'Start with echoes the bat confuses.',
          'That gives you a pattern of similarities.',
          'Its similarities. That’s a piece of its point of view.',
        ),
        counter('Draw every wave in finer detail.', 'You’ve sharpened the picture of the air.'),
      ],
      reading: [
        counter('All of them. I memorized the map.', 'Memorize a menu. How full are you?'),
        finish(
          'None. I needn’t feel it to explain it.',
          'Then explain how it sounds to the bat.',
          'Let’s start with why two different echoes sound the same to it.',
        ),
      ],
      map: [
        finish(
          'Could a map capture every difference it feels?',
          'Perhaps. Would the pattern capture how each echo feels?',
          'If the feeling changed, how could the bat itself tell?',
        ),
        counter('So bats have no inner life.', 'My trouble imagining it is hardly the bat’s trouble.'),
      ],
    },
  },
  {
    name: 'Searle',
    portrait: 5,
    opening: 'I use a rulebook to answer Chinese mail. I know no Chinese.',
    beats: {
      open: [
        hit(
          'You don’t. What about you plus the book?',
          'I’ll memorize every rule. Now I’m the whole system. Still no Chinese.',
          'memory',
        ),
        counter(
          'Send a harder letter.',
          'Perfect reply. I matched the symbols. What did I just say?',
          'symbols',
          'letter',
        ),
      ],
      memory: [
        counter(
          'Then translate those replies for me.',
          'The rules pair Chinese signs. Where would I get the English?',
          'translate',
        ),
        hit(
          'Could you run two minds in one head?',
          'A second mind in my head? What makes it a Chinese speaker?',
          'second',
        ),
      ],
      symbols: [
        hit(
          'Ask the system. You’re only the clerk.',
          'I’ll run it all in my head. I’d still need a translation.',
          'translate',
        ),
        counter(
          'A perfect answer proves you understood.',
          'My printer gives perfect answers. Does it understand them?',
          'printer',
        ),
      ],
      second: [
        finish(
          'It answers a new pun with a better one.',
          'Clever output. How do the rules give the pun a meaning?',
          'When you get an English pun, which neuron gets it?',
        ),
        counter(
          'It applies the rules faster than you.',
          'Speed up a clerk and you get a faster clerk.',
          'clerk',
        ),
      ],
      clerk: [
        counter(
          'It gives the right reply every time.',
          'The right output still leaves me shuffling symbols.',
          'output',
        ),
        finish(
          'Does the clerk know all the system knows?',
          'I say yes. You still owe me an account of this other mind.',
          'You can run a chess program by hand and miss the trap it’s laying.',
        ),
      ],
      translate: [
        hit(
          'Fair. A Chinese speaker needn’t translate.',
          'Granted. But the marks mean nothing to me in any language.',
          'marks',
        ),
        counter('Add a Chinese dictionary.', 'More symbols defined by more symbols.', 'dictionary'),
      ],
      printer: [
        counter('Yes. It printed every word.', 'By that test the paper is fluent too.'),
        hit(
          'Can a printer answer a new question?',
          'No. The room can. It follows rules for manipulating marks.',
          'dictionary',
        ),
      ],
      marks: [
        counter(
          'Then we need a faster processor.',
          'A billion meaningless marks a second are still marks.',
          'signals',
        ),
        finish(
          'You can run rules without seeing the point.',
          'Exactly. Where would the understanding be?',
          'In the system. Run a chess program by hand. You can miss its trap.',
        ),
      ],
      dictionary: [
        hit(
          'Let it learn “hot” by touching a stove.',
          'Now you’ve added a body. The program still gets symbols.',
          'speed',
        ),
        counter(
          'Add a rule for every possible reply.',
          'Even an endless list of rules only tells me which marks to make.',
        ),
      ],
      output: [
        counter(
          'All fluent replies prove understanding.',
          'Then a phrasebook understands every reply on its pages.',
        ),
        finish(
          'You shuffle marks. Who follows the story?',
          'Nobody. I’m doing all the work myself.',
          'You could run a chess program by hand and miss its best move.',
        ),
      ],
      signals: [
        finish(
          'What does a single neuron understand?',
          'Nothing. The brain as a whole understands.',
          'Then give the whole program the same hearing.',
        ),
        counter('A bigger dictionary will fix it.', 'More marks explaining other marks.'),
      ],
      speed: [
        finish(
          'What does a neuron get but signals?',
          'A living brain has causal powers. Can a program duplicate them?',
          'Which power would a working replica have to lack?',
        ),
        counter(
          'Perfect imitation settles it.',
          'A perfect simulation of a stomach still can’t digest lunch.',
        ),
      ],
    },
  },
  {
    name: 'Chalmers',
    portrait: 3,
    opening: 'Imagine my zombie twin. Physically identical. No experience.',
    beats: {
      open: [
        counter(
          'Scan both brains for the difference.',
          'Every neuron matches. That’s what an exact twin means.',
          'scan',
          'scan',
        ),
        hit(
          'Can you imagine it, or just say the words?',
          'I can describe the whole physical story without mentioning feeling.',
          'story',
        ),
      ],
      story: [
        hit(
          'Omitting pain doesn’t make it absent.',
          'Right. I have to keep every physical detail and take away pain.',
          'coherent',
        ),
        counter(
          'Then the twin would stay silent.',
          'Its brain makes it say “That hurts!” Mine does too.',
          'report',
        ),
      ],
      scan: [
        hit(
          'So what makes you talk about pain?',
          'My brain. My twin says “That hurts!” without any pain.',
          'report',
        ),
        counter(
          'Punch both. See who flinches.',
          'Both flinch. Both yell. Only one feels the blow.',
          'flinch',
          'punch',
        ),
      ],
      coherent: [
        counter(
          'If you can imagine it, it exists.',
          'I can imagine a unicorn. Where shall I stable it?',
          'unicorn',
        ),
        finish(
          'Even its conviction that it feels pain?',
          'It judges that it hurts. Only a being in pain can know it hurts.',
          'How could you tell whether you know or merely judge?',
        ),
      ],
      unicorn: [
        finish(
          'Does naming a thing make it possible?',
          'No. The twin still has to make sense in every detail.',
          'Have you imagined its certainty too, or just its speech?',
        ),
        counter(
          'No unicorns, so none are possible.',
          'Again you confuse what exists with what could exist.',
          'possible',
        ),
      ],
      report: [
        counter('Then your twin is lying.', 'A lie takes intent. My twin is as sincere as I am.', 'sincere'),
        hit(
          'So pain does no work in that report?',
          'The physical story suffices for the words. I still feel the pain.',
          'words',
        ),
      ],
      flinch: [
        hit(
          'Even its certainty could be wrong. Yours too?',
          'My pain is present to me. My twin merely judges it’s in pain.',
          'sincere',
        ),
        counter('The louder one feels it.', 'Same lungs. Same scream. Same volume.'),
      ],
      words: [
        finish(
          'Why trust a report that needs no pain?',
          'I trust my pain directly. How that warrants the report is harder.',
          'Your twin says “I trust my pain directly” too. Why believe you?',
        ),
        counter(
          'Then the twin must feel it too.',
          'That’s the very link you need to show is necessary.',
          'link',
        ),
      ],
      sincere: [
        hit(
          'Can you keep that judgment and drop pain?',
          'That’s what I think is possible. You’re asking me to prove it.',
          'doubt',
        ),
        counter('So it must be acting.', 'It isn’t pretending. There’s no lie to catch.'),
      ],
      link: [
        finish(
          'Keep every judgment. What have you removed?',
          'The experience those judgments are about.',
          'How would your twin notice if you put it back?',
        ),
        counter(
          'Same words always mean the same thing.',
          'A recording of my voice says the same words. Does it hurt?',
        ),
      ],
      doubt: [
        counter(
          'No test could settle it. Case closed.',
          'A limit on tests is a limit on us. Why bind reality to it?',
        ),
        finish(
          'Your twin would give this very argument.',
          'Yes. Its reasons would have purely physical causes.',
          'Then your argument could be made without ever having a feeling.',
        ),
      ],
      possible: [
        counter(
          'No test can find it. So it’s impossible.',
          'A limit on tests is a limit on us. Why bind reality to it?',
        ),
        finish(
          'What makes your painless twin possible?',
          'I think the idea survives even the closest scrutiny.',
          'Then let’s check the part where it claims to be conscious.',
        ),
      ],
    },
  },
];

// A successful reply advances the argument. A counter leaves the question open.
type Move = [label: string, next: number | string];
type Beat = [line: string, ...moves: Move[]];
export type Fight = { name: string; beats: Beat[]; outro: string };
export const fights: Fight[] = [
  {
    name: 'Descartes',
    beats: [
      [
        'Mind and body are separate.',
        ['Punch Descartes.', 1],
        ['Raise your hand.', 2],
        ['So you have two brains?', 'One brain. One mind. Keep up.'],
      ],
      [
        'OW! My jaw!',
        ['Punch again.', 'Twice the pain. Same argument.'],
        ['Did your jaw feel that?', 3],
        ['So bodies exist.', 'I never said I was a ghost.'],
      ],
      [
        'There. My mind told my arm to move.',
        ['With what muscles?', 4],
        ['Now wave.', 'Goodbye.'],
        ['So your arm thinks?', 'It takes orders.'],
      ],
      [
        'My mind felt it. My jaw took the hit.',
        ['Then your mind has teeth.', 'A toothache has no teeth.'],
        ['Glad we agree.', 'We absolutely do not.'],
        ['How did it cross over?', -1],
      ],
      [
        'The mind needs no muscles!',
        ['Then it’s magic.', 'Call it what you like.'],
        ['How does it push matter?', -1],
        ['Arm wrestle him.', 'My body can do that too.'],
      ],
    ],
    outro: 'Where? The pineal gland. How? Uh...',
  },
  {
    name: 'Mary',
    beats: [
      [
        'I know all the physics of color.',
        ['Show her the equations.', 'I wrote them.'],
        ['Ever seen red?', 1],
        ['Red? Try 700 nm.', 'I said ALL the physics.'],
      ],
      [
        'No. My whole world is black and white.',
        ['Describe a sunset.', 'I know the words.'],
        ['Show her a red apple.', 2],
        ['Turn up the brightness.', 'Now it’s very white.'],
      ],
      [
        'THAT’s red! A new fact!',
        ['New fact or new skill?', -1],
        ['Forget you saw it.', 'Too late.'],
        ['Read the textbook again.', 'Still black ink on white paper.'],
      ],
    ],
    outro: 'I can spot red now. A skill, yes.',
  },
  {
    name: 'Chalmers',
    beats: [
      [
        'My zombie is your exact physical twin.',
        ['Check its pulse.', 'Same pulse.'],
        ['Scan its brain.', 'Same brain.'],
        ['What’s missing?', 1],
      ],
      [
        'It feels nothing. Not even pain.',
        ['Punch the zombie.', 2],
        ['Ask if it feels pain.', 'It says yes. Just like you.'],
        ['Then it won’t flinch.', 'Same reflexes.'],
      ],
      [
        'It yelled “OW!” Just like you.',
        ['So it must feel pain.', 'Or just make the right noise.'],
        ['Why trust MY “OW”?', -1],
        ['That was my line!', 'You two should start a band.'],
      ],
    ],
    outro: 'You win. Your zombie wants a rematch.',
  },
];

export const DRILL_CATEGORIES = [
  { value: 'warmup', label: 'Warm-Up' },
  { value: 'passing', label: 'Passing & Reception' },
  { value: 'serving', label: 'Serving' },
  { value: 'attack', label: 'Attack & Spiking' },
  { value: 'blocking', label: 'Blocking & Defense' },
  { value: 'game', label: 'Game Situation' },
]

export const DRILL_LEVELS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'competitive', label: 'Competitive' },
]

export const DRILL_INTENSITIES = [
  { value: 'low', label: 'Low', weight: 1 },
  { value: 'medium', label: 'Medium', weight: 2 },
  { value: 'high', label: 'High', weight: 3 },
]

export const TRAINING_PHASES = [
  { value: 'warmup', label: 'Warm-Up' },
  { value: 'main', label: 'Main Part' },
  { value: 'cooldown', label: 'Game & Cool-Down' },
]

export const INITIAL_DRILLS = [
  {
    id: 'drill-1',
    title: 'Dynamic Ball Warm-Up',
    category: 'warmup',
    level: 'beginner',
    duration: 10,
    minPlayers: 2,
    intensity: 'low',
    equipment: ['ball'],
    description:
      'Light jogging, shoulder mobility, and short-distance peppering in pairs with a gradual increase in tempo.',
    isCustom: false,
  },
  {
    id: 'drill-2',
    title: 'Overhead Setting on the Move',
    category: 'passing',
    level: 'beginner',
    duration: 12,
    minPlayers: 2,
    intensity: 'low',
    equipment: ['ball', 'cones'],
    description:
      'Players volley overhead passes back and forth, sidestepping to touch a cone after every contact. Focus on getting under the ball early.',
    isCustom: false,
  },
  {
    id: 'drill-3',
    title: 'Serve Receive to Setter Target',
    category: 'passing',
    level: 'intermediate',
    duration: 15,
    minPlayers: 6,
    intensity: 'medium',
    equipment: ['balls', 'net', 'target'],
    description:
      'A three-player reception unit passes targeted float serves from across the net with the goal of delivering a high-accuracy ball to zone 2/3.',
    isCustom: false,
  },
  {
    id: 'drill-4',
    title: 'Float Serve Zone Accuracy',
    category: 'serving',
    level: 'intermediate',
    duration: 12,
    minPlayers: 4,
    intensity: 'medium',
    equipment: ['balls', 'net', 'cones'],
    description:
      'Servers alternate targeting marked zones 1, 5, and 6 on the opposite court, scoring one point for each clean hit inside the target area.',
    isCustom: false,
  },
  {
    id: 'drill-5',
    title: 'Jump Serve Under Pressure',
    category: 'serving',
    level: 'competitive',
    duration: 15,
    minPlayers: 4,
    intensity: 'high',
    equipment: ['balls', 'net'],
    description:
      'Series of 10 full-speed jump serves aiming to hit at least 8 in-bounds while maintaining aggressive pace and consistent toss height.',
    isCustom: false,
  },
  {
    id: 'drill-6',
    title: 'Outside Hitter Approach & Spike',
    category: 'attack',
    level: 'intermediate',
    duration: 18,
    minPlayers: 6,
    intensity: 'high',
    equipment: ['balls', 'net'],
    description:
      'Setter delivers high balls to zone 4 while outside hitters alternate hitting line and cross-court shots with balanced landing mechanics.',
    isCustom: false,
  },
  {
    id: 'drill-7',
    title: 'Quick Middle Attack Combination',
    category: 'attack',
    level: 'competitive',
    duration: 15,
    minPlayers: 5,
    intensity: 'high',
    equipment: ['balls', 'net'],
    description:
      'Middle blockers work on jump timing for first-tempo sets immediately following an accurate pass from the backcourt.',
    isCustom: false,
  },
  {
    id: 'drill-8',
    title: 'Double Block Transition & Coverage',
    category: 'blocking',
    level: 'intermediate',
    duration: 15,
    minPlayers: 6,
    intensity: 'high',
    equipment: ['balls', 'net'],
    description:
      'Middle blocker reads the setter, closes a solid double block on the pin, and back-row defenders shift into coverage positions.',
    isCustom: false,
  },
  {
    id: 'drill-9',
    title: 'Backcourt Digging vs. Hard Driven Hits',
    category: 'blocking',
    level: 'beginner',
    duration: 12,
    minPlayers: 4,
    intensity: 'medium',
    equipment: ['balls'],
    description:
      'Coach or partner hits controlled attacks at a defending pair. Focus on low athletic posture, quiet platform, and keeping the ball playable.',
    isCustom: false,
  },
  {
    id: 'drill-10',
    title: 'Guided 6v6 Scrimmage with Passing Bonus',
    category: 'game',
    level: 'competitive',
    duration: 20,
    minPlayers: 12,
    intensity: 'high',
    equipment: ['ball', 'net'],
    description:
      'Controlled set to 15 points where any kill scored off a three-option pass awards the attacking team 2 bonus points.',
    isCustom: false,
  },
]

import type { Activity, ThemeKey } from '../types'

export const THEME_META: Record<
  ThemeKey,
  { label: string; focus: string; color: string; bg: string }
> = {
  adl: {
    label: 'Daily Life Activities',
    focus: 'Real routine tasks',
    color: 'var(--color-theme-adl)',
    bg: '#e3f6f2',
  },
  arm_shoulder: {
    label: 'Arm & Shoulder',
    focus: 'Reaching, lifting',
    color: 'var(--color-theme-arm)',
    bg: '#fdeae5',
  },
  hand_fine_motor: {
    label: 'Hand & Fine Motor',
    focus: 'Grasping, finger extension',
    color: 'var(--color-theme-hand)',
    bg: '#efe9ff',
  },
  balance_mobility: {
    label: 'Balance & Mobility',
    focus: 'Weight-shifting, standing',
    color: 'var(--color-theme-balance)',
    bg: '#e5f1fb',
  },
  cognitive: {
    label: 'Cognitive Training',
    focus: 'Memory, attention, sequencing',
    color: 'var(--color-theme-cognitive)',
    bg: '#faf1de',
  },
  life_roles: {
    label: 'Life Roles & Reintegration',
    focus: 'Personal goals',
    color: 'var(--color-theme-life)',
    bg: '#fbe6ef',
  },
}

const DIFFICULTY_LABEL: Record<number, string> = {
  1: 'Early Recovery',
  2: 'Intermediate',
  3: 'Advanced',
  4: 'Reintegration',
}

export function difficultyLabel(level: number) {
  return DIFFICULTY_LABEL[level] ?? 'Early Recovery'
}

export const ACTIVITIES: Activity[] = [
  {
    id: 'adl-morning-routine',
    name: 'Morning Routine',
    theme: 'adl',
    subtitle: 'Wash your face and brush your teeth with your affected hand',
    difficultyLevel: 1,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Bathroom counter',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat with your own toothbrush and a washcloth at the sink.',
      steps: [
        'Hold the toothbrush with a relaxed grip, thumb on top.',
        'Bring the brush to your mouth slowly, pausing halfway.',
        'Use small circular motions for 30 seconds.',
      ],
      adaptation: 'Use a thick-handled toothbrush if grip is weak, or a suction-cup brush holder.',
    },
  },
  {
    id: 'adl-kitchen-helper',
    name: 'Kitchen Helper',
    theme: 'adl',
    subtitle: 'Stir, pour, and wipe down the counter',
    difficultyLevel: 2,
    equipmentNeeded: ['towel'],
    spaceNeeded: 'Kitchen counter',
    timeNeeded: '15 min',
    instructions: {
      repeatCue: 'Repeat with a real bowl and spoon in your kitchen.',
      steps: [
        'Hold a bowl steady with your affected hand.',
        'Stir with your stronger hand for 20 slow rotations.',
        'Wipe the counter in long, straight strokes.',
      ],
      adaptation: 'Use a non-slip mat under the bowl if grip is weak.',
    },
  },
  {
    id: 'adl-getting-dressed',
    name: 'Getting Dressed',
    theme: 'adl',
    subtitle: 'Practice buttons, zippers, and sleeves',
    difficultyLevel: 2,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat while getting dressed in the morning.',
      steps: [
        'Guide your affected arm through the sleeve first.',
        'Line up buttons before attempting to close them.',
        'Take breaks between each fastening if fatigued.',
      ],
      adaptation: 'Swap small buttons for larger ones or magnetic closures if fingers tire quickly.',
    },
  },
  {
    id: 'adl-fold-laundry',
    name: 'Fold the Laundry',
    theme: 'adl',
    subtitle: 'Fold towels and pair socks',
    difficultyLevel: 3,
    equipmentNeeded: ['towel'],
    spaceNeeded: 'Small desk',
    timeNeeded: '15 min',
    instructions: {
      repeatCue: 'Repeat with a basket of towels at home.',
      steps: [
        'Smooth the towel flat using both hands.',
        'Fold in half, pressing the crease with your affected hand.',
        'Stack folded items into a pile.',
      ],
      adaptation: 'Start with washcloths before moving to full-size towels.',
    },
  },
  {
    id: 'adl-make-bed',
    name: 'Make the Bed',
    theme: 'adl',
    subtitle: 'Pull sheets taut and arrange pillows',
    difficultyLevel: 3,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Outdoor space',
    timeNeeded: '20 min',
    instructions: {
      repeatCue: 'Repeat on your own bed at home.',
      steps: [
        'Reach across the bed with your affected arm to pull the sheet.',
        'Smooth wrinkles using a sweeping motion.',
        'Lift and place pillows at the head of the bed.',
      ],
      adaptation: 'Sit with arm support if balance is not steady while leaning over the bed.',
    },
  },

  {
    id: 'arm-reach-shelf',
    name: 'Reach for the Shelf',
    theme: 'arm_shoulder',
    subtitle: 'Practice controlled overhead reaching',
    difficultyLevel: 1,
    equipmentNeeded: ['chair'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat reaching toward a shelf or cabinet at home.',
      steps: [
        'Sit or stand with feet shoulder-width apart.',
        'Raise your affected arm slowly toward shoulder height.',
        'Hold for 3 seconds, then lower with control.',
      ],
      adaptation: 'Sit with arm support if balance is not steady.',
    },
  },
  {
    id: 'arm-wipe-window',
    name: 'Wipe the Window',
    theme: 'arm_shoulder',
    subtitle: 'Large circular arm motions',
    difficultyLevel: 2,
    equipmentNeeded: ['towel'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat on a window or mirror with a cloth.',
      steps: [
        'Hold a cloth loosely in your affected hand.',
        'Make wide circular motions at chest height.',
        'Switch direction halfway through.',
      ],
      adaptation: 'Tape the cloth to your hand with a soft wrap if grip is weak.',
    },
  },
  {
    id: 'arm-carry-basket',
    name: 'Carry the Basket',
    theme: 'arm_shoulder',
    subtitle: 'Build carrying strength and endurance',
    difficultyLevel: 3,
    equipmentNeeded: ['therapy ball'],
    spaceNeeded: 'Outdoor space',
    timeNeeded: '15 min',
    instructions: {
      repeatCue: 'Repeat carrying a light basket around the house.',
      steps: [
        'Grip the basket handle with both hands if needed.',
        'Walk 10 steps forward, keeping the basket steady.',
        'Set it down with control, not a drop.',
      ],
      adaptation: 'Start with an empty basket, adding light items as strength improves.',
    },
  },
  {
    id: 'arm-open-curtains',
    name: 'Open the Curtains',
    theme: 'arm_shoulder',
    subtitle: 'Cross-body reaching and pulling',
    difficultyLevel: 2,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat opening and closing curtains or blinds at home.',
      steps: [
        'Reach across your body with your affected arm.',
        'Pull the curtain smoothly, keeping your shoulder relaxed.',
        'Return to start and repeat 8 times.',
      ],
      adaptation: 'Use a lightweight curtain or scarf on a rod if your actual curtains are heavy.',
    },
  },

  {
    id: 'hand-turn-key',
    name: 'Turn the Key',
    theme: 'hand_fine_motor',
    subtitle: 'Wrist rotation and pinch grip',
    difficultyLevel: 1,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '5 min',
    instructions: {
      repeatCue: 'Repeat with a real key and lock, or a key on a table.',
      steps: [
        'Pinch the key between thumb and first two fingers.',
        'Rotate your wrist a quarter turn, then back.',
        'Repeat 10 times, resting as needed.',
      ],
      adaptation: 'Use a key turner attachment if pinch grip is weak.',
    },
  },
  {
    id: 'hand-pick-coins',
    name: 'Pick Up the Coins',
    theme: 'hand_fine_motor',
    subtitle: 'Fine finger pickup and release',
    difficultyLevel: 2,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat with coins or buttons on a flat table.',
      steps: [
        'Place 10 coins flat on the table.',
        'Pick up each coin with thumb and index finger.',
        'Drop each into a cup, one at a time.',
      ],
      adaptation: 'Use larger poker chips instead of coins if finger control is limited.',
    },
  },
  {
    id: 'hand-button-practice',
    name: 'Button Practice',
    theme: 'hand_fine_motor',
    subtitle: 'Buttoning and unbuttoning fabric',
    difficultyLevel: 3,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat with a shirt or a button practice board.',
      steps: [
        'Line the button up with the hole using both hands.',
        'Push the button through slowly with your affected hand.',
        'Unbutton and repeat 5 times.',
      ],
      adaptation: 'Start with large buttons before moving to shirt-sized ones.',
    },
  },
  {
    id: 'hand-hold-pen',
    name: 'Hold the Pen',
    theme: 'hand_fine_motor',
    subtitle: 'Grip and controlled writing motion',
    difficultyLevel: 2,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat writing your name or drawing lines on paper.',
      steps: [
        'Hold the pen with a relaxed tripod grip.',
        'Draw slow, straight lines across the page.',
        'Try writing your name once you feel steady.',
      ],
      adaptation: 'Use a thick-handled pen or foam grip if fingers tire quickly.',
    },
  },

  {
    id: 'balance-stand-reach',
    name: 'Stand and Reach',
    theme: 'balance_mobility',
    subtitle: 'Weight-shift while reaching forward',
    difficultyLevel: 1,
    equipmentNeeded: ['chair'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat next to a sturdy chair or counter.',
      steps: [
        'Stand tall with a chair nearby for support.',
        'Shift your weight slightly forward as you reach.',
        'Return to center and repeat 8 times.',
      ],
      adaptation: 'Keep one hand on the chair at all times if balance is not steady.',
    },
  },
  {
    id: 'balance-step-side',
    name: 'Step to the Side',
    theme: 'balance_mobility',
    subtitle: 'Lateral stepping for stability',
    difficultyLevel: 2,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Outdoor space',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat along a hallway or open room at home.',
      steps: [
        'Stand with feet together, hands free or near support.',
        'Step sideways with your affected leg, then bring the other foot to meet it.',
        'Repeat 10 steps each direction.',
      ],
      adaptation: 'Stay close to a wall for light support if needed.',
    },
  },
  {
    id: 'balance-sit-to-stand',
    name: 'Sit to Stand',
    theme: 'balance_mobility',
    subtitle: 'Controlled transfers from a chair',
    difficultyLevel: 2,
    equipmentNeeded: ['chair'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat from your own chair or sofa.',
      steps: [
        'Scoot to the edge of the seat.',
        'Lean forward slightly and push up through your legs.',
        'Lower back down with control, not a drop.',
      ],
      adaptation: 'Use a higher, firmer chair if standing up feels difficult.',
    },
  },
  {
    id: 'balance-walk-line',
    name: 'Walk the Line',
    theme: 'balance_mobility',
    subtitle: 'Heel-to-toe walking for coordination',
    difficultyLevel: 4,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Outdoor space',
    timeNeeded: '15 min',
    instructions: {
      repeatCue: 'Repeat along a straight line of tape or a hallway seam.',
      steps: [
        'Place your heel just in front of the toes of your other foot.',
        'Walk forward slowly for 10 steps.',
        'Turn around carefully and repeat.',
      ],
      adaptation: 'Walk near a wall for occasional light support.',
    },
  },

  {
    id: 'cog-whats-missing',
    name: "What's Missing?",
    theme: 'cognitive',
    subtitle: 'Spot the missing item in a set',
    difficultyLevel: 1,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '5 min',
    instructions: {
      repeatCue: 'Repeat with everyday objects on a table.',
      steps: [
        'Look at 5 objects on the table for 10 seconds.',
        'Close your eyes while one is removed.',
        'Name the object that is missing.',
      ],
      adaptation: 'Start with 3 objects instead of 5 if recall is difficult.',
    },
  },
  {
    id: 'cog-sort-groceries',
    name: 'Sort the Groceries',
    theme: 'cognitive',
    subtitle: 'Categorize items by type',
    difficultyLevel: 2,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat sorting real pantry or fridge items at home.',
      steps: [
        'Gather a mix of food items or pictures of food.',
        'Sort into groups: fruits, vegetables, and packaged goods.',
        'Explain your reasoning out loud for each group.',
      ],
      adaptation: 'Use pictures instead of real items if handling objects is tiring.',
    },
  },
  {
    id: 'cog-todays-date',
    name: "Today's Date",
    theme: 'cognitive',
    subtitle: 'Orientation and short-term recall',
    difficultyLevel: 1,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '5 min',
    instructions: {
      repeatCue: 'Repeat each morning as part of your routine.',
      steps: [
        "State today's day, date, and month out loud.",
        'Name one thing planned for later today.',
        'Check a calendar to confirm.',
      ],
      adaptation: 'Keep a large-print calendar visible nearby as a visual cue.',
    },
  },
  {
    id: 'cog-steps-in-order',
    name: 'Steps in Order',
    theme: 'cognitive',
    subtitle: 'Sequence a familiar task correctly',
    difficultyLevel: 3,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '10 min',
    instructions: {
      repeatCue: 'Repeat by describing steps of a task you do daily.',
      steps: [
        'Pick a familiar task, like making tea.',
        'List the steps out loud in the correct order.',
        'Check yourself against a written checklist.',
      ],
      adaptation: 'Use picture cards showing each step if verbal recall is difficult.',
    },
  },

  {
    id: 'life-back-to-desk',
    name: 'Back to the Desk',
    theme: 'life_roles',
    subtitle: 'Combine hand and cognitive skills for work tasks',
    difficultyLevel: 4,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Small desk',
    timeNeeded: '20 min',
    instructions: {
      repeatCue: 'Repeat at your own desk or workspace.',
      steps: [
        'Type or write a short sentence using your affected hand.',
        'Organize 3 documents or files in order.',
        'Take a short break, then repeat.',
      ],
      adaptation: 'Use voice-to-text tools for longer writing tasks if fatigue sets in.',
    },
  },
  {
    id: 'life-hold-grandchild',
    name: 'Hold the Grandchild',
    theme: 'life_roles',
    subtitle: 'Safe, supported holding practice',
    difficultyLevel: 3,
    equipmentNeeded: ['therapy ball'],
    spaceNeeded: 'Small desk',
    timeNeeded: '15 min',
    instructions: {
      repeatCue: 'Practice with a weighted doll or pillow before the real thing.',
      steps: [
        'Sit with both arms supported on armrests.',
        'Practice a secure two-arm hold on a pillow.',
        'Hold steady for 30 seconds, then release gently.',
      ],
      adaptation: 'Always practice seated with support until confidence is high.',
    },
  },
  {
    id: 'life-tend-garden',
    name: 'Tend the Garden',
    theme: 'life_roles',
    subtitle: 'Outdoor reaching, gripping, and standing',
    difficultyLevel: 3,
    equipmentNeeded: ['none'],
    spaceNeeded: 'Outdoor space',
    timeNeeded: '20 min',
    instructions: {
      repeatCue: 'Repeat in your own garden or with potted plants.',
      steps: [
        'Reach down to a low plant, bending at the knees.',
        'Grip and pull a small weed or leaf gently.',
        'Stand back up with control.',
      ],
      adaptation: 'Use raised planters to avoid deep bending if balance is limited.',
    },
  },
  {
    id: 'life-cook-simple-meal',
    name: 'Cook a Simple Meal',
    theme: 'life_roles',
    subtitle: 'Multi-step task combining several skills',
    difficultyLevel: 4,
    equipmentNeeded: ['towel'],
    spaceNeeded: 'Kitchen counter',
    timeNeeded: '30 min',
    instructions: {
      repeatCue: 'Repeat preparing a simple recipe in your own kitchen.',
      steps: [
        'Gather 3-4 ingredients and set them on the counter.',
        'Follow each step of a simple recipe, one at a time.',
        'Clean up using wiping and folding motions.',
      ],
      adaptation: 'Use pre-chopped ingredients to reduce knife use if grip is weak.',
    },
  },
]

export function activitiesByTheme(theme: ThemeKey) {
  return ACTIVITIES.filter((a) => a.theme === theme)
}

export function getActivity(id: string) {
  return ACTIVITIES.find((a) => a.id === id)
}

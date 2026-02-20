export type ResourceSection = {
  title: string
  bullets: string[]
}

export type ResourceItem = {
  id: string
  title: string
  description: string
  category: 'Mind' | 'Sleep' | 'Focus' | 'Habits' | 'Calm' | 'Energy'
  image: { uri: string }
  sections: ResourceSection[]
}

export const resourcesData: ResourceItem[] = [
  {
    id: 'stress',
    title: 'Stress Management',
    description: 'Feeling overwhelmed? Learn practical ways to reduce stress and feel in control.',
    category: 'Calm',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Stress%20management.webp' },
    sections: [
      {
        title: 'Understanding Stress',
        bullets: [
          'Stress is your body\'s natural response to challenges, but chronic stress can take a toll on your mental and physical health.',
          'When stressed, your body releases hormones like cortisol and adrenaline, preparing you for action.',
          'While short-term stress can be motivating, prolonged stress can lead to burnout, anxiety, and other health issues.'
        ],
      },
      {
        title: 'Quick Stress Relief',
        bullets: [
          '🌬️ Box Breathing: Inhale for 4 seconds, hold for 4, exhale for 4, hold for 4. Repeat 3-5 times.',
          '👣 5-4-3-2-1 Grounding: Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste.',
          '🔄 Progressive Muscle Relaxation: Tense and release each muscle group from toes to head.'
        ],
      },
      {
        title: 'Daily Stress Management',
        bullets: [
          '📅 Set realistic daily goals and prioritize tasks to avoid feeling overwhelmed.',
          '🧘‍♀️ Practice 10 minutes of mindfulness meditation each morning.',
          '🚶‍♂️ Take short movement breaks every hour to reset your mind and body.',
          '📵 Schedule digital detox periods to reduce information overload.'
        ],
      },
      {
        title: 'Building Resilience',
        bullets: [
          '💪 Reframe challenges as opportunities for growth and learning.',
          '🤝 Maintain strong social connections for emotional support.',
          '😴 Prioritize quality sleep to improve stress resilience.',
          '🍎 Nourish your body with balanced meals and stay hydrated.'
        ],
      },
      {
        title: 'When to Seek Help',
        bullets: [
          'If stress feels overwhelming or unmanageable, reach out to a mental health professional.',
          'Look for signs like persistent sadness, changes in sleep/appetite, or loss of interest in activities.',
          'Remember that asking for help is a sign of strength, not weakness.'
        ],
      },
    ],
  },
  {
    id: 'sleep',
    title: 'Sleep & Relaxation',
    description: 'Build a relaxing routine to boost energy and focus the next day.',
    category: 'Sleep',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Sleep%20&%20Relaxation.webp' },
    sections: [
      {
        title: 'Why it matters',
        bullets: [
          'Sleep powers memory and learning.',
          'Good sleep improves mood and stress tolerance.',
          'A calm nightly routine cues your brain for rest.'
        ],
      },
      {
        title: 'Try this',
        bullets: [
          'Set a consistent sleep window (e.g., 10:30pm–6:30am).',
          'Screens off 45 minutes before bed; use warm light.',
          'Do 5 minutes of slow breathing or gentle stretching.'
        ],
      },
    ],
  },
  {
  id: 'healthy-mind',
    title: 'Healthy Mind Habits',
    description: 'Small daily actions that build resilience and positivity.',
    category: 'Habits',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Healthy%20Mind%20Habits.webp' },
    sections: [
      {
        title: 'Why it matters',
        bullets: [
          'Habits reduce decision fatigue and stabilize motivation.',
          'Positive self-talk shifts your brain toward effective action.',
          'Consistency beats intensity for long-term well‑being.'
        ],
      },
      {
        title: 'Try this',
        bullets: [
          'Daily 2-minute gratitude write-up.',
          'Morning sunlight for 5–10 minutes.',
          'Micro-wins: pick one tiny action and repeat daily.'
        ],
      },
    ],
  },
    
  {
    id: 'focus-study',
    title: 'Focus & Study Skills',
    description: 'Practical strategies to remember more and study with less stress.',
    category: 'Focus',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Focus%20&%20Study%20Skill.webp' },
    sections: [
      {
        title: 'Why it matters',
        bullets: [
          'Focused work shortens total study time.',
          'Active recall and spaced repetition increase retention.',
          'Clear plans reduce exam anxiety.'
        ],
      },
      {
        title: 'Try this',
        bullets: [
          'Pomodoro 25/5 with 4 cycles, then a longer break.',
          'Write 3 key points from memory after each session.',
          'Plan tomorrow’s top 3 tasks before bed.'
        ],
      },
    ],
  },
  {
    id: 'peer-support-sharing',
    title: 'Peer Support & sharing',
    description: 'Use your breath to shift your state in under 60 seconds.',
    category: 'Calm',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Peer%20Support%20&%20Sharing.webp' },
    sections: [
      {
        title: 'Why it matters',
        bullets: [
          'Breath regulates your nervous system quickly.',
          'Exhale-focused breathing reduces arousal.',
          'Simple to learn, works anywhere.'
        ],
      },
      {
        title: 'Try this',
        bullets: [
          '4-7-8 Breathing: In 4, hold 7, out 8. Repeat x4.',
          'Physiological sigh: In, top-up in, long exhale. Repeat x3.',
          'Pair with a short walk for added calm.'
        ],
      },
    ],
  },
  {
    id: 'digital-wellness',
    title: 'Digital Wellness',
    description: 'Plan your day with clarity to reduce stress and increase results.',
    category: 'Energy',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Digital%20Wellness.webp' },
    sections: [
      {
        title: 'Why it matters',
        bullets: [
          'Reduces last-minute cramming and overwhelm.',
          'Creates more free time with better focus blocks.',
          'Helps you say no to low-priority tasks.'
        ],
      },
      {
        title: 'Try this',
        bullets: [
          'Time-block your top 3 priorities first.',
          'Batch similar tasks to avoid context switching.',
          'Protect 1–2 hours of deep work daily.'
        ],
      },
    ],
  },
  {
    id: 'growth-mindset-motivation',
    title: 'Growth Mindset & Motivation',
    description: 'Reduce digital fatigue and improve focus with simple rules.',
    category: 'Habits',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Growth%20Mindset%20&%20Motivation.webp' },
    sections: [
      {
        title: 'Why it matters',
        bullets: [
          'Less doomscrolling lowers stress and improves sleep.',
          'Notifications fragment attention and memory.',
          'Clear boundaries increase deep work time.'
        ],
      },
      {
        title: 'Try this',
        bullets: [
          'Use app limits and grayscale at night.',
          'Move social apps off the first screen.',
          'Create a no-phone zone for meals and study.'
        ],
      },
    ],
  },
  {
    id: 'values-and-citizenship-education',
    title: 'Values and Citizenship Education ',
    description: 'Practical steps to stay calm and recall what you studied.',
    category: 'Calm',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Values%20and%20Citizenship%20Education.webp' },
    sections: [
      {
        title: 'Why it matters',
        bullets: [
          'Anxiety narrows thinking; calm expands recall.',
          'Pre-performance routines reduce nerves.',
          'A plan beats panic.'
        ],
      },
      {
        title: 'Try this',
        bullets: [
          'Pre-exam routine: breathing + quick review + positive cue.',
          'On-exam: start with easiest questions to build momentum.',
          'Post-exam: jot lessons; plan small improvements.'
        ],
      },
    ],
  },
  {
    id: 'physical-wellness-nutrition',
    title: 'Physical wellness & nutrition',
    description: 'Shift from perfection to progress and accelerate learning.',
    category: 'Mind',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/Physical%20wellness%20&%20Nutrition.webp' },
    sections: [
      {
        title: 'Why it matters',
        bullets: [
          'Effort grows ability when feedback guides practice.',
          'Mistakes = data for the next attempt.',
          'Curiosity outperforms fear.'
        ],
      },
      {
        title: 'Try this',
        bullets: [
          'Reframe “I can’t” to “I can’t yet, but I can learn.”',
          'Ask: What 1 skill would make everything else easier?',
          'Track reps, not results, during learning blocks.'
        ],
      },
    ],
  },
  {
    id: 'when-to-ask-for-help',
    title: 'When to Ask for Help',
    description: 'Know the signs and get guidance on when to reach out for support.',
    category: 'Calm',
    image: { uri: 'https://www.novowellness.ai/Resource%20Images/When%20to%20Ask%20for%20Help.webp' },
    sections: [
      {
        title: 'It’s okay to reach out',
        bullets: [
          'Asking for help is a healthy skill and a sign of strength.',
          'Support can come from friends, family, teachers, counselors, or professionals.',
          'You deserve care, even if you can still function day-to-day.'
        ],
      },
      {
        title: 'Common signs you may need support',
        bullets: [
          'Feeling overwhelmed most days or unable to cope with stress.',
          'Persistent sadness, anxiety, irritability, or panic symptoms.',
          'Sleep/appetite changes, low energy, or difficulty concentrating.',
          'Withdrawing from friends, activities, or school/work responsibilities.'
        ],
      },
      {
        title: 'When to seek urgent help',
        bullets: [
          'If you have thoughts of harming yourself or someone else.',
          'If you feel unsafe, trapped, or unable to control your actions.',
          'If you are in immediate danger, call your local emergency number right away.'
        ],
      },
      {
        title: 'Small first steps',
        bullets: [
          'Pick one trusted person and share one sentence about what you’re feeling.',
          'Write down what’s been hardest lately and bring it to a conversation.',
          'If talking feels tough, send a message instead of speaking face-to-face.'
        ],
      },
    ],
  }
]

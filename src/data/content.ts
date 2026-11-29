/** Shared marketing content: differentiators and the service process. */

export const differentiators = [
  {
    icon: 'list',
    title: 'Room-by-room checklists',
    text: 'Every visit follows a written checklist tailored to your space, so nothing depends on memory or guesswork.',
  },
  {
    icon: 'calendar',
    title: 'Scheduling that fits you',
    text: 'Weekly, bi-weekly, monthly or one-time visits — with easy rescheduling when life gets busy.',
  },
  {
    icon: 'chat',
    title: 'Clear, upfront quotes',
    text: 'You’ll know what’s included and what it costs before we start. No vague estimates, no surprises.',
  },
  {
    icon: 'leaf',
    title: 'Low-odor product options',
    text: 'Prefer fragrance-free or plant-based products? Just let us know and we’ll plan around it.',
  },
] as const;

export const processSteps = [
  {
    title: 'Request a quote',
    text: 'Share a few details about your space and the service you need. It takes about a minute.',
  },
  {
    title: 'Get a tailored plan',
    text: 'We confirm the scope, build your checklist and send a clear quote with available time slots.',
  },
  {
    title: 'Enjoy the results',
    text: 'Our team arrives on time, follows the plan and checks in afterward to make sure everything’s right.',
  },
] as const;

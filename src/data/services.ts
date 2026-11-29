import { photos, type Photo } from './images';

export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string;
  includes: string[];
  idealFor: string;
  photo: Photo;
  icon: 'home' | 'sparkle' | 'box' | 'building';
}

export const services: Service[] = [
  {
    slug: 'residential',
    title: 'Residential Cleaning',
    summary: 'Recurring or one-time cleaning that keeps your home consistently fresh and comfortable.',
    description:
      'Our standard home visit covers every room you live in, on a schedule that fits your week — weekly, every other week, or monthly.',
    includes: [
      'Dusting of reachable surfaces, shelves and décor',
      'Kitchen counters, sink, stovetop and appliance exteriors',
      'Bathrooms sanitized: tub, shower, toilet and vanity',
      'Vacuuming and mopping of all floors',
      'Beds made and trash removed',
    ],
    idealFor: 'Busy households that want a reliably clean home without giving up their weekends.',
    photo: photos.vacuum,
    icon: 'home',
  },
  {
    slug: 'deep-cleaning',
    title: 'Deep Cleaning',
    summary: 'A top-to-bottom reset for the details a routine clean doesn’t reach.',
    description:
      'A longer, more detailed visit that tackles built-up grime and the spots that are easy to overlook — a great first visit or seasonal refresh.',
    includes: [
      'Everything in Residential Cleaning',
      'Baseboards, door frames and light switches',
      'Inside microwave and detailed appliance fronts',
      'Grout, fixtures and hard-water spots in bathrooms',
      'Window sills, vents and ceiling-fan blades',
    ],
    idealFor: 'Spring cleaning, pre-holiday prep, or getting a home back on track.',
    photo: photos.bathroom,
    icon: 'sparkle',
  },
  {
    slug: 'move-in-move-out',
    title: 'Move-in / Move-out Cleaning',
    summary: 'Empty-home cleaning that gets a property ready for its next chapter.',
    description:
      'Designed for vacant homes and apartments, this service focuses on the surfaces and spaces that are only accessible when rooms are empty.',
    includes: [
      'Inside cabinets, drawers and closets',
      'Inside oven and refrigerator (on request)',
      'Full kitchen and bathroom detailing',
      'Walls spot-cleaned and floors deep-cleaned',
      'Final walkthrough checklist',
    ],
    idealFor: 'Renters, homeowners, landlords and property managers between occupants.',
    photo: photos.apartmentBright,
    icon: 'box',
  },
  {
    slug: 'commercial',
    title: 'Commercial Cleaning',
    summary: 'Flexible cleaning plans for offices, studios and small commercial spaces.',
    description:
      'Scheduled before or after business hours so your team walks into a clean, welcoming workspace without disruption.',
    includes: [
      'Workstations, conference rooms and common areas',
      'Restrooms and break rooms cleaned and restocked',
      'Trash and recycling removal',
      'Floor care for carpet, tile and hard surfaces',
      'Custom checklist built around your space',
    ],
    idealFor: 'Offices, retail studios, clinics and other small-to-mid-size workplaces.',
    photo: photos.officeGlass,
    icon: 'building',
  },
];

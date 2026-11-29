/**
 * Demonstration photography served from the Unsplash image CDN
 * (https://unsplash.com/license). The CDN resizes and converts to
 * WebP/AVIF on the fly (`auto=format`), so no large originals ship with the site.
 */
export interface Photo {
  id: string;
  alt: string;
}

export const photos = {
  heroWindow: { id: '1581578731548-c64695cc6952', alt: 'Cleaning professional wiping a bright window in a modern home' },
  bathroom: { id: '1584622650111-993a426fbf0a', alt: 'Spotless modern bathroom with a glass shower and white vanity' },
  vacuum: { id: '1527515637462-cff94eecc1ac', alt: 'Cordless vacuum cleaning a patterned rug' },
  kitchenMarble: { id: '1556911220-bff31c812dba', alt: 'Clean kitchen counter with neatly arranged fruit and cookware' },
  houseExterior: { id: '1600585154340-be6161a56a0c', alt: 'Modern house exterior with large windows at dusk' },
  houseModern: { id: '1600566753190-17f0baa2a6c3', alt: 'Contemporary home exterior with wood and glass facade' },
  kitchenWhite: { id: '1484154218962-a197022b5858', alt: 'Bright white kitchen with an island and pendant lights' },
  officeOpen: { id: '1497366216548-37526070297c', alt: 'Open-plan office with polished concrete floors' },
  officeGlass: { id: '1497366811353-6870744d04b2', alt: 'Modern office space with floor-to-ceiling windows' },
  sprayGlove: { id: '1628177142898-93e36e4e3a50', alt: 'Gloved hand holding a spray bottle against a light wall' },
  glovesHeart: { id: '1585421514738-01798e348b17', alt: 'Two hands in blue cleaning gloves forming a heart shape' },
  stairs: { id: '1502005229762-cf1b2da7c5d6', alt: 'Bright entryway with a modern wood staircase' },
  livingYellow: { id: '1586023492125-27b2c045efd7', alt: 'Minimal living room with a yellow armchair and wood floors' },
  bedroom: { id: '1616594039964-ae9021a400a0', alt: 'Neatly made bed in a calm, modern bedroom' },
  bathroomWhite: { id: '1552321554-5fefe8c9ef14', alt: 'White bathroom with a freestanding sink and plants' },
  livingFireplace: { id: '1584622781564-1d987f7333c1', alt: 'Living room with a fireplace and large bright windows' },
  livingModern: { id: '1600607687939-ce8a6c25118c', alt: 'Modern living room with a grey sofa and wood accent wall' },
  livingWarm: { id: '1556228453-efd6c1ff04f6', alt: 'Warm living room with soft seating and indoor plants' },
  apartment: { id: '1522708323590-d24dbb6b0267', alt: 'Tidy open-plan apartment with a dining area' },
  apartmentBright: { id: '1560448204-e02f11c3d0e2', alt: 'Bright apartment living room ready for new residents' },
  livingGallery: { id: '1600210492486-724fe5c67fb0', alt: 'Styled living room with a gallery wall and fresh plants' },
  livingSoft: { id: '1583847268964-b28dc8f51f92', alt: 'Soft neutral living room with a round coffee table' },
  officeNight: { id: '1603712725038-e9334ae8f39f', alt: 'Cleaner working in a commercial space after hours' },
  loft: { id: '1595846519845-68e298c2edd8', alt: 'Open loft living space with leather sofa and natural light' },
} satisfies Record<string, Photo>;

export function unsplashUrl(id: string, width: number, height?: number, quality = 72): string {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(width), q: String(quality) });
  if (height) params.set('h', String(height));
  return `https://images.unsplash.com/photo-${id}?${params.toString()}`;
}

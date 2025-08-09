
import { Event } from './types';

export const EVENTS: Event[] = [
  {
    id: 'tech-conf-2024',
    name: 'Global Tech Innovators Conference 2024',
    date: '2024-10-26T09:00:00Z',
    venue: 'Metropolis Convention Center',
    description: 'Join the brightest minds in technology as they unveil the future of AI, blockchain, and sustainable tech. A three-day event full of keynotes, workshops, and networking opportunities.',
    image: 'https://picsum.photos/seed/tech/600/400',
    upiId: 'eventpass@upi',
    qrCodeImage: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=eventpass.tech@upi&pn=Tech%20Innovators%20Conference`,
  },
  {
    id: 'music-fest-2024',
    name: 'Summer Soundwave Music Festival',
    date: '2024-08-15T14:00:00Z',
    venue: 'Sunset Valley Park',
    description: 'Experience an unforgettable weekend with a lineup of world-renowned DJs and live bands. Food trucks, art installations, and non-stop music await!',
    image: 'https://picsum.photos/seed/music/600/400',
    upiId: 'soundwave.fest@upi',
    qrCodeImage: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=soundwave.fest@upi&pn=Soundwave%20Festival`,
  },
  {
    id: 'art-expo-2024',
    name: 'Modern Art Expo 2024',
    date: '2024-09-05T11:00:00Z',
    venue: 'The Grand Gallery',
    description: 'A curated exhibition of groundbreaking work from contemporary artists around the globe. Discover new perspectives and purchase unique pieces for your collection.',
    image: 'https://picsum.photos/seed/art/600/400',
    upiId: 'art-expo@upi',
    // This event intentionally has no QR code to demonstrate the optional field.
  }
];

export const ADMIN_PASSWORD = 'dk';
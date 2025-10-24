import type { Bus } from './types';
import { PlaceHolderImages } from './placeholder-images';

const busImage = PlaceHolderImages.find(img => img.id === 'bus-side-view');

export const mockBuses: Bus[] = [
  {
    id: '1',
    name: 'Blue Arrow Express',
    type: 'Sleeper',
    source: 'New York',
    destination: 'Boston',
    departureTime: '2024-08-15T09:00:00Z',
    estimatedArrivalTime: '2024-08-15T13:30:00Z',
    contact: '+1-202-555-0104',
    currentLatitude: 41.8781,
    currentLongitude: -87.6298,
    destinationLatitude: 42.3601,
    destinationLongitude: -71.0589,
    historicalLingerTimes: [120, 180, 90],
    imageUrl: busImage?.imageUrl || "https://picsum.photos/seed/bus1/600/400"
  },
  {
    id: '2',
    name: 'City Hopper',
    type: 'Semi-Sleeper',
    source: 'New York',
    destination: 'Boston',
    departureTime: '2024-08-15T10:30:00Z',
    estimatedArrivalTime: '2024-08-15T15:00:00Z',
    contact: '+1-202-555-0157',
    currentLatitude: 41.5,
    currentLongitude: -87.1,
    destinationLatitude: 42.3601,
    destinationLongitude: -71.0589,
    historicalLingerTimes: [150, 100, 200],
    imageUrl: busImage?.imageUrl || "https://picsum.photos/seed/bus2/600/400"
  },
  {
    id: '3',
    name: 'Metro Connect',
    type: 'Seater',
    source: 'San Francisco',
    destination: 'Los Angeles',
    departureTime: '2024-08-15T11:00:00Z',
    estimatedArrivalTime: '2024-08-15T19:00:00Z',
    contact: '+1-202-555-0188',
    currentLatitude: 35.7796,
    currentLongitude: -120.4179,
    destinationLatitude: 34.0522,
    destinationLongitude: -118.2437,
    historicalLingerTimes: [300, 240, 360],
    imageUrl: busImage?.imageUrl || "https://picsum.photos/seed/bus3/600/400"
  },
];

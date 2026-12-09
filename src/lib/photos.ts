import little01 from '../assets/photos/little-01.jpeg'
import little02 from '../assets/photos/little-02.jpeg'
import little03 from '../assets/photos/little-03.jpeg'
import little04 from '../assets/photos/little-04.jpeg'
import today from '../assets/photos/today.jpeg'

export type Photo = { src: string; alt: string }

/** Oldest memories first, so the reel plays like growing up. */
export const CHILDHOOD_PHOTOS: Photo[] = [
  { src: little01, alt: 'Tiny Ankhi posing against a pink wall' },
  { src: little02, alt: 'Little Ankhi grinning with a finger on her cheek' },
  { src: little03, alt: 'Little Ankhi with a huge smile in a yellow tee' },
  { src: little04, alt: 'Little Ankhi resting her chin on her hands' },
]

export const TODAY_PHOTO: Photo = { src: today, alt: 'Ankhi today, smiling by the river' }

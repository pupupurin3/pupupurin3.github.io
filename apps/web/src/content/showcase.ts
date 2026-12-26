import { asset } from '../lib/asset'

export interface Showcase {
  /** Slug of the project it belongs to. */
  slug: string
  name: string
  tools: string
  image: string
  alt: string
  /** Set for a render on a light plain backdrop, to blend the backdrop into the panel. */
  blend?: boolean
}

// The renders shown in the hero panel, in order.
export const showcase: Showcase[] = [
  { slug: 'angela-toy-figure', name: 'Angela', tools: 'Maya + Arnold', image: asset('img/angela-pose.webp'), alt: 'Angela, a chibi figure with light blue hair and a navy coat', blend: true },
  { slug: 'street-corner', name: 'Street Corner', tools: 'Maya', image: asset('img/hero-model.png'), alt: 'A street corner diorama with a vending machine, power pole and balcony' },
]

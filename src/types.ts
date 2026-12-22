import type { Text } from '@/lib/i18n'

export type Media = { id: number; alt: string; url: string; width: number; height: number; variants?: { url: string; width: number }[] }

export type Dish = { name: Text; qty: string; price: number; allergens?: string; ingredients?: Text; new?: boolean }
export type DishGroup = { name?: Text; note?: Text; items: Dish[] }
export type Category = { id: string; name: Text; groups: DishGroup[] }
export type Allergen = { code: string; short: Text; full: Text }
export type Menu = { categories: Category[]; allergens: Allergen[] }

export type Site = {
  official: string
  /** As written in the site's language: with the country code for visitors from abroad. */
  phone: string
  email: string
  company: string
  cui: string
  register: string
  gps: string
  map: string
  photo: Media
  featured: string[]
  zones: { places: Text[]; min: number }[]
  social: { label: string; href: string }[]
  links: Record<'park' | 'neotour' | 'pdf' | 'privacy' | 'cookies' | 'anpc', string>
}

type Strings<K extends string> = Record<K, string>
type PageText = Strings<'title' | 'lead' | 'description'>
export type Texts = {
  nav: Strings<NavKey>
  ui: Strings<'skip' | 'home' | 'mainMenu' | 'open' | 'close' | 'external' | 'language' | 'call' | 'order' | 'isNew' | 'allergens' | 'from' | 'lei' | 'categories' | 'fullMenu' | 'facts'>
  home: Strings<'metaTitle' | 'metaDescription' | 'title' | 'lead' | 'hours' | 'menuButton' | 'menuTitle' | 'pizzaTitle' | 'pizzaButton' | 'newButton' | 'whereTitle'>
  pages: Record<NavKey | 'meniu' | 'despre', PageText>
  menu: Strings<'priceNote' | 'priceShort' | 'allergenLink' | 'allergenTitle' | 'allergenWarning' | 'allergenMissing' | 'pdf' | 'pdfNote' | 'wednesday'>
  delivery: Strings<'title' | 'zone' | 'min' | 'fee' | 'other' | 'note' | 'strip' | 'link'>
  contact: Strings<'phone' | 'email' | 'address' | 'addressText' | 'hours' | 'hoursText' | 'hoursNote' | 'gps' | 'map' | 'company' | 'register' | 'directionsTitle' | 'directions' | 'missingTitle' | 'missing' | 'form' | 'formLink' | 'formHref'>
  about: Strings<'source' | 'partnersTitle' | 'park' | 'neotour' | 'docsTitle' | 'privacy' | 'cookies' | 'anpc'> & { text: string[] }
  footer: Strings<'about' | 'menu' | 'contact' | 'aboutLink' | 'social' | 'notice'>
  notFound: Strings<'title' | 'text'>
}
/** The items of the main menu, in the order of the official site. */
export type NavKey = 'nou' | 'pizza' | 'paste' | 'salate' | 'desert' | 'bauturi' | 'contact'

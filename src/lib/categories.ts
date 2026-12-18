import { IconType } from 'react-icons'
import {
  LuApple,
  LuBeef,
  LuCarrot,
  LuCookie,
  LuCroissant,
  LuMilk,
  LuSprayCan,
  LuWheat,
} from 'react-icons/lu'

export type CategoryInfo = {
  name: string
  short: string
  icon: IconType
  heading: string
  description: string
  button: string
  badge: string
  image: string
}

export const HERO_CATEGORIES: CategoryInfo[] = [
  {
    name: 'Vegetables',
    short: 'Vegetables',
    icon: LuCarrot,
    heading: 'Fresh Vegetables, Fresh Living',
    description: 'Crisp, farm-fresh vegetables picked for your daily meals and delivered to your door.',
    button: 'Shop Vegetables',
    badge: 'Farm fresh daily',
    image: 'https://loremflickr.com/1400/900/vegetables?lock=11',
  },
  {
    name: 'Fresh Fruits',
    short: 'Fresh Fruits',
    icon: LuApple,
    heading: "Nature's Sweetest Picks",
    description: 'Juicy seasonal fruits, full of flavour and goodness, ready whenever you crave something sweet.',
    button: 'Shop Fruits',
    badge: 'Seasonal favourites',
    image: 'https://loremflickr.com/1400/900/fruits?lock=12',
  },
  {
    name: 'Meat & Fish',
    short: 'Meat & Fish',
    icon: LuBeef,
    heading: 'Premium Cuts, Fresh Catch',
    description: 'Hygienically handled meat and fresh fish from trusted local stores.',
    button: 'Shop Meat & Fish',
    badge: 'Handled with care',
    image: 'https://loremflickr.com/1400/900/meat,fish?lock=13',
  },
  {
    name: 'Dairy & Eggs',
    short: 'Dairy & Eggs',
    icon: LuMilk,
    heading: 'Farm Fresh Dairy, Every Morning',
    description: 'Milk, eggs, yogurt and more, collected fresh to start your day right.',
    button: 'Shop Dairy & Eggs',
    badge: 'Fresh every morning',
    image: 'https://loremflickr.com/1400/900/dairy,milk?lock=14',
  },
  {
    name: 'Rice & Essentials',
    short: 'Rice & Essentials',
    icon: LuWheat,
    heading: 'Stock Up Your Kitchen Staples',
    description: 'Rice, oil, lentils and every pantry essential at fair prices.',
    button: 'Shop Essentials',
    badge: 'Great value packs',
    image: 'https://loremflickr.com/1400/900/rice,grocery?lock=15',
  },
  {
    name: 'Snacks & Beverages',
    short: 'Snacks & Beverages',
    icon: LuCookie,
    heading: 'Snack Time, Sorted',
    description: 'Tasty snacks and refreshing drinks for tea time, movie nights and everything between.',
    button: 'Shop Snacks',
    badge: 'Crunchy and cool',
    image: 'https://loremflickr.com/1400/900/snacks?lock=16',
  },
  {
    name: 'Bakery',
    short: 'Bakery',
    icon: LuCroissant,
    heading: 'Warm, Soft and Freshly Baked',
    description: 'Fresh bread, cookies and pastries baked to make every day a little sweeter.',
    button: 'Shop Bakery',
    badge: 'Freshly baked',
    image: 'https://loremflickr.com/1400/900/bakery,bread?lock=17',
  },
  {
    name: 'Household Essentials',
    short: 'Household',
    icon: LuSprayCan,
    heading: 'Keep Your Home Sparkling',
    description: 'Cleaning and everyday household items so your home always feels fresh.',
    button: 'Shop Household',
    badge: 'Everyday savers',
    image: 'https://loremflickr.com/1400/900/cleaning?lock=18',
  },
]
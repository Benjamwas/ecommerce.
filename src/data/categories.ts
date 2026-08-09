import { Category } from '../types';
import { productImages as IMG } from './products';

export const categories: Category[] = [
{
  id: 'c1',
  name: 'Electronics',
  slug: 'electronics',
  blurb: 'Phones, audio, cameras',
  icon: 'Smartphone',
  count: 148,
  accent: 'from-[#0a84ff] to-[#22d3ee]',
  image: IMG.phone,
  featured: true,
  visible: true
},
{
  id: 'c2',
  name: 'Fashion',
  slug: 'fashion',
  blurb: 'Outerwear and layers',
  icon: 'Shirt',
  count: 312,
  accent: 'from-[#7c5cff] to-[#0a84ff]',
  image: IMG.jacket,
  featured: true,
  visible: true
},
{
  id: 'c3',
  name: 'Shoes',
  slug: 'shoes',
  blurb: 'Runners and trainers',
  icon: 'Footprints',
  count: 96,
  accent: 'from-[#10b981] to-[#22d3ee]',
  image: IMG.sneaker,
  featured: true,
  visible: true
},
{
  id: 'c4',
  name: 'Accessories',
  slug: 'accessories',
  blurb: 'Bags, eyewear, small goods',
  icon: 'Glasses',
  count: 204,
  accent: 'from-[#22d3ee] to-[#7c5cff]',
  image: IMG.bag,
  featured: true,
  visible: true
},
{
  id: 'c5',
  name: 'Home',
  slug: 'home',
  blurb: 'Lighting and living',
  icon: 'Lamp',
  count: 88,
  accent: 'from-[#0a84ff] to-[#10b981]',
  image: IMG.lamp,
  featured: true,
  visible: true
},
{
  id: 'c6',
  name: 'Beauty',
  slug: 'beauty',
  blurb: 'Skin, hair, ritual',
  icon: 'Sparkles',
  count: 176,
  accent: 'from-[#7c5cff] to-[#22d3ee]',
  image: IMG.skincare,
  featured: true,
  visible: true
},
{
  id: 'c7',
  name: 'Sports',
  slug: 'sports',
  blurb: 'Train, move, recover',
  icon: 'Dumbbell',
  count: 64,
  accent: 'from-[#10b981] to-[#0a84ff]',
  image: IMG.watch,
  featured: false,
  visible: true
},
{
  id: 'c8',
  name: 'Lifestyle',
  slug: 'lifestyle',
  blurb: 'Bundles and gifting',
  icon: 'Gift',
  count: 42,
  accent: 'from-[#0a84ff] to-[#7c5cff]',
  image: IMG.camera,
  featured: false,
  visible: true
}];


export const popularSearches = ['Aurora Pro', 'noise cancelling', 'running shoes', 'serum', 'tote bag', 'smartwatch'];
export const recentSearches = ['drift runner 42', 'halo studio', 'lamp'];
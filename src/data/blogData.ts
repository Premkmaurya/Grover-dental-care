export interface BlogPostItem {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  content: string;
  tags: string[];
}

import blog1Img from '../assets/images/gallery_2.png';
import blog2Img from '../assets/images/gallery_1.png';
import blog3Img from '../assets/images/hero_fallback.png';

export const blogPosts: BlogPostItem[] = [
  {
    slug: 'painless-root-canal-treatment-lucknow',
    title: 'Understanding Modern Root Canal Treatment: Comfortable, Painless, and Tooth-Saving',
    excerpt: 'How modern rotary endodontics eliminates toothache and saves infected natural teeth without pain or discomfort.',
    category: 'Endodontics',
    readTime: '5 min read',
    date: 'November 20, 2026',
    author: 'Dr. Rohit Grover',
    image: blog1Img,
    tags: ['Root Canal', 'Painless Dentistry', 'Rotary Endodontics', 'Tooth Pain', 'Lucknow'],
    content: `
Many patients feel nervous when they hear the words "root canal." However, modern dental technology has completely transformed this treatment into a routine, comfortable, and pain-free procedure that saves your natural teeth.

### What Causes the Need for a Root Canal?
Deep decay, untreated cavities, repeated dental procedures, or tooth trauma can cause bacteria to reach the soft pulp chamber inside your tooth. When this pulp becomes inflamed or infected, it causes acute sensitivity to hot or cold, persistent throbbing pain, or swelling.

### The Modern Rotary Endodontic Advantage
At Dr Grover's Dental Care in Naka Hindola, Lucknow, we utilize modern rotary endodontic equipment. Unlike older manual techniques, rotary instruments use flexible nickel-titanium tools operated by specialized electric motors:
*   **Speed and Precision**: Rotary instruments smoothly clean and shape canals with micro-level accuracy.
*   **Enhanced Comfort**: The treatment is performed under effective local anesthesia, making the entire procedure completely pain-free.
*   **Single-Sitting Capability**: In many cases, cleanings and fillings can be completed in a single convenient appointment.

### Saving Your Natural Tooth
Preserving your natural tooth is always the preferred clinical goal. Once the infected canal is cleaned, disinfected, and sealed, a durable ceramic or zirconia crown is placed to restore normal chewing strength and aesthetic appearance for years to come.
    `
  },
  {
    slug: 'dental-implant-guide',
    title: 'The Complete Guide to Dental Implants: Permanent Tooth Replacement',
    excerpt: 'An in-depth look at how biocompatible dental implants restore natural chewing strength, prevent bone loss, and recreate your smile.',
    category: 'Implants',
    readTime: '6 min read',
    date: 'November 10, 2026',
    author: 'Dr. Rohit Grover',
    image: blog2Img,
    tags: ['Dental Implants', 'Tooth Replacement', 'Restorative Dentistry', 'Lucknow'],
    content: `
Living with missing teeth affects more than appearance—it impacts how you chew, how you speak, and can cause surrounding teeth to shift and the jawbone to recede over time. Dental implants are recognized worldwide as the gold standard for permanent tooth replacement.

### How a Dental Implant Works
Unlike removable dentures or traditional bridges that rely on neighboring teeth, a dental implant replaces both the root and the crown:
1.  **Titanium Fixture**: A biocompatible titanium anchor is gently positioned in the jawbone to serve as a sturdy artificial root.
2.  **Osseointegration**: Over a healing period, bone naturally integrates around the implant, creating a solid permanent foundation.
3.  **Zirconia or Ceramic Crown**: A custom-matched crown is securely fastened, perfectly matching the shade, shape, and biting strength of your natural teeth.

### Benefits of Choosing Implants
*   **Prevents Bone Resorption**: Implants stimulate the jawbone just like natural roots, preventing facial sagging.
*   **Preserves Adjacent Teeth**: No healthy neighbouring teeth need to be shaved or altered.
*   **Lifelong Durability**: With routine oral hygiene and periodic dental checkups, implants provide a dependable, permanent solution.
    `
  },
  {
    slug: 'clear-aligners-vs-braces',
    title: 'Clear Aligners vs. Traditional Braces: Finding the Right Path to a Straight Smile',
    excerpt: 'Comparing discreet clear aligners and orthodontic braces for crooked teeth, spacing, and bite correction.',
    category: 'Orthodontics',
    readTime: '4 min read',
    date: 'October 28, 2026',
    author: 'Dr. Sulabh Grover',
    image: blog3Img,
    tags: ['Orthodontics', 'Clear Aligners', 'Braces', 'Smile Design', 'Lucknow'],
    content: `
A straight, harmonious smile not only enhances self-confidence but also makes teeth significantly easier to clean, reducing the risk of plaque buildup and gum inflammation.

### Clear Aligners: The Discreet Modern Solution
Clear aligners are custom-made, transparent medical plastic trays that fit snugly over your teeth.
*   **Virtually Invisible**: Ideal for adults, working professionals, and teenagers who prefer an unnoticeable option.
*   **Removable Convenience**: You can remove your aligners during meals, celebrations, and routine brushing, avoiding dietary restrictions.
*   **Comfort**: Smooth plastic edges mean no sharp brackets or wires rubbing against cheeks and gums.

### Traditional & Ceramic Braces
For complex bite corrections, severe crowding, or major rotational adjustments, conventional metal or tooth-colored ceramic braces remain a highly reliable standard. Fixed brackets ensure constant alignment pressure without relying on patient compliance.

### Which is Right for You?
During an orthodontic consultation at Dr Grover's Dental Care, we evaluate your bite structure, crowding levels, and personal lifestyle to recommend the most effective alignment trajectory.
    `
  }
];

export const getBlogPostSchema = (post: BlogPostItem) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt,
    'author': {
      '@type': 'Person',
      'name': post.author
    },
    'datePublished': post.date,
    'image': post.image
  };
};

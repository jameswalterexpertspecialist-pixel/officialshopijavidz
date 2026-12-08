import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

type Device = 'phone' | 'tablet' | 'laptop' | 'desktop';

type StoreTemplate = {
  name: string;
  platform: string;
  type: string;
  description: string;
  image: string;
  crop: Record<Device, string>;
};

const TEMPLATES: StoreTemplate[] = [
  {
    name: 'StyleHaven',
    platform: 'Shopify',
    type: 'Fashion & Apparel',
    description: 'A polished fashion storefront designed to stay sharp on every screen.',
    image: '/images/StyleHaven_Responsive_Storefront_Showcase.webp',
    crop: { phone: '0% center', tablet: '18% center', laptop: '52% center', desktop: '100% center' },
  },
  {
    name: 'Lumara Naturel',
    platform: 'WooCommerce',
    type: 'Wellness & Beauty',
    description: 'A calm, conversion-led wellness store with botanical storytelling.',
    image: '/images/Luxury_E-Commerce_Design_Showcase_(1).webp',
    crop: { phone: '24% center', tablet: '45% center', laptop: '68% center', desktop: '100% center' },
  },
  {
    name: 'Luna & Co.',
    platform: 'Etsy',
    type: 'Jewelry & Accessories',
    description: 'A warm marketplace presence built around handmade detail and trust.',
    image: '/images/Luna_&_Co._Multi-Device_Jewelry_Storefront.webp',
    crop: { phone: '0% center', tablet: '18% center', laptop: '52% center', desktop: '100% center' },
  },
  {
    name: 'Calrey',
    platform: 'Amazon',
    type: 'Luxury Jewelry',
    description: 'A premium product experience where presentation leads the purchase journey.',
    image: '/images/Shopijavid_Luxury_Jewelry_Showcase_(1).webp',
    crop: { phone: '20% center', tablet: '46% center', laptop: '70% center', desktop: '100% center' },
  },
  {
    name: 'UrbanKicks',
    platform: 'Wix',
    type: 'Footwear & Fashion',
    description: 'A high-energy storefront designed around movement and limited drops.',
    image: '/images/UrbanKicks_E-Commerce_Showcase.webp',
    crop: { phone: '18% center', tablet: '43% center', laptop: '68% center', desktop: '100% center' },
  },
];

function StorePreview({ template, device }: { template: StoreTemplate; device: Device }) {
  return (
    <div className={`store-device store-device-${device}`}>
      <div className="store-screen">
        <img
          src={template.image}
          alt={`${template.name} ${device} storefront preview`}
          className="store-showcase-image"
          style={{ '--store-image-position': template.crop[device] } as CSSProperties}
        />
      </div>
    </div>
  );
}

export default function CommerceShowcase() {
  const [current, setCurrent] = useState(0);
  const [device, setDevice] = useState<Device>('desktop');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const selected = TEMPLATES[current];
  const devices: Device[] = ['phone', 'tablet', 'laptop', 'desktop'];

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setCurrent(value => (value + 1) % TEMPLATES.length), 6500);
    return () => window.clearInterval(timer);
  }, [reduced]);

  const move = (direction: number) => setCurrent(value => (value + direction + TEMPLATES.length) % TEMPLATES.length);

  return (
    <div className="commerce-showcase">
      <div className="showcase-toolbar">
        <div className="showcase-devices" role="tablist" aria-label="Preview device">
          {devices.map(item => (
            <button key={item} onClick={() => setDevice(item)} className={device === item ? 'is-active' : ''} role="tab" aria-selected={device === item}>
              {item}
            </button>
          ))}
        </div>
        <div className="showcase-controls">
          <button onClick={() => move(-1)} aria-label="Previous store design"><ChevronLeft size={18} /></button>
          <span>{String(current + 1).padStart(2, '0')} / {String(TEMPLATES.length).padStart(2, '0')}</span>
          <button onClick={() => move(1)} aria-label="Next store design"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="showcase-viewport">
        <div className="showcase-track" style={{ transform: `translateX(-${current * 100}%)` }}>
          {TEMPLATES.map(template => (
            <div className="showcase-slide" key={template.name}>
              <StorePreview template={template} device={device} />
            </div>
          ))}
        </div>
      </div>
      <div className="showcase-caption">
        <div>
          <span className="showcase-index">{String(current + 1).padStart(2, '0')}</span>
          <div>
            <h3>{selected.name}</h3>
            <p>{selected.platform} · {selected.type} — {selected.description}</p>
          </div>
        </div>
        <ArrowUpRight size={20} />
      </div>
      <div className="showcase-dots" aria-label="Choose store design">
        {TEMPLATES.map((template, index) => (
          <button key={template.name} onClick={() => setCurrent(index)} className={index === current ? 'is-active' : ''} aria-label={`Show ${template.name}`} />
        ))}
      </div>
    </div>
  );
}

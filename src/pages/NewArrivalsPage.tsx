import { SectionHeading } from '../components/ui/Glass';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import { Breadcrumbs } from '../components/ui/Primitives';
import { ProductCard } from '../components/shop/ProductCard';
import { useNewArrivals } from '../lib/hooks';

export function NewArrivalsPage() {
  const { data } = useNewArrivals();
  const products = data || [];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'New arrivals' }]} />
      <div className="mt-6">
        <Reveal>
          <SectionHeading eyebrow="Just landed" title="New arrivals" subtitle="Fresh into the Nairobi warehouse this week, in the order they arrived." />
        </Reveal>
      </div>
      <Stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p: any) => (
          <StaggerItem key={p.id} className="h-full">
            <ProductCard product={p} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

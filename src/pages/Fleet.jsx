import PageHeader from '../components/layout/PageHeader';
import FleetGrid from '../components/fleet/FleetGrid';

export default function Fleet() {
  return (
    <>
      <PageHeader
        eyebrow="Our Fleet"
        title="One Fleet."
        intro="Every truck, every trailer, every crane — owned, maintained, and operated by Roadtainers. No subcontracting, no surprises."
        breadcrumbs={[{ label: 'Fleet' }]}
      />
      <section className="py-20 bg-brand-ink">
        <div className="container-px max-w-8xl mx-auto">
          <FleetGrid />
        </div>
      </section>
    </>
  );
}

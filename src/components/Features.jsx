const projectManagementFeatures = [
  { name: 'Daily work', accent: true },
  { name: 'Task Management', accent: false },
  { name: 'Equipment', accent: false },
  { name: 'Issue & Snag', accent: true },
  { name: 'Inspection Request', accent: false },
  { name: 'Project Drawings', accent: false },
  { name: 'Testing Reports', accent: false },
  { name: 'Internal Chat', accent: true },
  { name: 'Work Reports', accent: false },
  { name: 'Quotations', accent: false },
  { name: 'Multiple organization', accent: false },
  { name: 'Notifications', accent: false },
];

const inventoryFeatures = [
  { name: 'Material Request', accent: true },
  { name: 'Purchase Order', accent: false },
  { name: 'GRN', accent: false },
  { name: 'Stock Transfer', accent: true },
  { name: 'Stock Consumption', accent: false },
  { name: 'Stock Reports', accent: false },
];

const paymentFeatures = [
  { name: 'Payment Tracking', accent: true },
  { name: 'Invoice Management', accent: false },
  { name: 'Expense Reports', accent: false },
  { name: 'Budget Control', accent: true },
];

function FeatureGroup({ title, features }) {
  return (
    <div className="text-center mb-12">
      <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6">{title}</h3>
      <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
        {features.map((feature, index) => (
          <span
            key={index}
            className={feature.accent ? 'feature-tag-accent' : 'feature-tag-primary'}
          >
            {feature.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24">
      {/* Header */}
      <div className="features-header py-12 md:py-16 text-center mb-12">
        <div className="container-custom mx-auto px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            FEATURES of buildcontrol - Construction App
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
            Transform the way you manage your construction site with the revolutionary Feature of buildcontrol
          </p>
        </div>
      </div>

      {/* Feature Groups */}
      <div className="container-custom mx-auto px-4 md:px-8">
        <FeatureGroup title="Project Management" features={projectManagementFeatures} />
        <FeatureGroup title="Inventory Management" features={inventoryFeatures} />
        <FeatureGroup title="Payment & Finance" features={paymentFeatures} />
      </div>
    </section>
  );
}

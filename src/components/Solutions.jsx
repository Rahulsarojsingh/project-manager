import { Building2, HardHat, Users, Wrench, ClipboardCheck, Truck } from 'lucide-react';

const solutions = [
  {
    icon: Building2,
    title: 'Builders',
    description: 'Complete project oversight with real-time updates and comprehensive reporting.',
  },
  {
    icon: HardHat,
    title: 'Contractors',
    description: 'Streamline daily operations and manage multiple sites efficiently.',
  },
  {
    icon: Users,
    title: 'Engineers',
    description: 'Technical documentation and inspection management in one place.',
  },
  {
    icon: Wrench,
    title: 'Sub-Contractors',
    description: 'Easy task assignments and progress tracking for specialized work.',
  },
  {
    icon: ClipboardCheck,
    title: 'Site Supervisors',
    description: 'Daily work logs, attendance, and real-time issue reporting.',
  },
  {
    icon: Truck,
    title: 'Material Suppliers',
    description: 'Inventory tracking and automated purchase order management.',
  },
];

export default function Solutions() {
  return (
    <section id="solution" className="section-padding section-muted">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Built for Everyone in Construction
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you're a builder, contractor, or engineer, buildcontrol adapts to your workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <div key={index} className="card-hover group">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                <solution.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">{solution.title}</h3>
              <p className="text-muted-foreground">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

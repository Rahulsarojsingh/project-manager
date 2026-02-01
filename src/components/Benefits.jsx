import { Shield, Cloud, Smartphone, RefreshCw, Lock, Zap } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: 'Data Security',
    description: 'Enterprise-grade security with encrypted data storage and transmission.',
  },
  {
    icon: Cloud,
    title: 'Cloud Storage',
    description: 'Access your projects from anywhere with secure cloud backup.',
  },
  {
    icon: Smartphone,
    title: 'Cross-Platform',
    description: 'Works seamlessly on iOS, Android, and Web browsers.',
  },
  {
    icon: RefreshCw,
    title: 'Real-time Sync',
    description: 'Instant synchronization across all devices and team members.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Your data remains private with role-based access controls.',
  },
  {
    icon: Zap,
    title: 'Fast & Reliable',
    description: 'Lightning-fast performance even with large project data.',
  },
];

export default function Benefits() {
  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Why Choose buildcontrol?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-leading features designed for modern construction management
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4 group">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-light flex items-center justify-center shadow-lg shadow-accent/20 group-hover:shadow-accent/40 transition-shadow">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-1">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

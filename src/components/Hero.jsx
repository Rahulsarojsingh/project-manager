import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero-gradient min-h-screen pt-40 md:pt-56 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-0 w-1/2 h-full opacity-10">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container-custom mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-slide-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-[1.1] md:leading-[1.1] tracking-tight">
              <span className="block">Modern</span>
              <span className="block">Construction</span>
              <span className="block">Management <span className="text-accent">On</span></span>
              <span className="text-accent">Your Fingertips</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Powerful Construction App for multi-project management with reliable data security and Privacy.
            </p>
            
            <p className="text-base text-muted-foreground max-w-xl">
              Real-time team synchronization across Apple, Android, and Web platforms with secure cloud storage.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#try" className="btn-primary gap-2">
                TRY FOR FREE
                <ArrowRight size={18} />
              </a>
              <a href="#demo" className="btn-outline gap-2">
                <Play size={18} />
                BOOK FREE DEMO
              </a>
            </div>

            {/* App Store Badges */}
            <div className="pt-6">
              <p className="text-sm text-muted-foreground mb-3">Download our Mobile App</p>
              <div className="flex gap-4">
                <a href="#" className="transition-transform hover:scale-105">
                  <div className="bg-foreground text-card px-4 py-2 rounded-lg flex items-center gap-2">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.5 12.5c0-1.58-.79-2.98-2-3.81V6.5C15.5 4.57 13.93 3 12 3s-3.5 1.57-3.5 3.5v2.19c-1.21.83-2 2.23-2 3.81 0 2.49 2.01 4.5 4.5 4.5h2c2.49 0 4.5-2.01 4.5-4.5zm-2 0c0 1.38-1.12 2.5-2.5 2.5h-2c-1.38 0-2.5-1.12-2.5-2.5 0-.83.41-1.56 1.03-2.01.39-.28.62-.73.62-1.21V6.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v2.78c0 .48.23.93.62 1.21.62.45 1.03 1.18 1.03 2.01z"/>
                    </svg>
                    <div>
                      <div className="text-xs opacity-75">GET IT ON</div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </div>
                </a>
                <a href="#" className="transition-transform hover:scale-105">
                  <div className="bg-foreground text-card px-4 py-2 rounded-lg flex items-center gap-2">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    <div>
                      <div className="text-xs opacity-75">Download on the</div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end lg:pr-12">
            <div className="relative animate-float scale-110 md:scale-125 lg:scale-150 transform transition-transform duration-700">
              {/* Phone Frame */}
              <div className="relative w-64 md:w-80 bg-foreground rounded-[3.5rem] p-4 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]">
                <div className="bg-muted rounded-[2.8rem] overflow-hidden border-4 border-foreground">
                  {/* Status Bar */}
                  <div className="bg-primary text-white px-4 py-2 flex items-center justify-between text-xs">
                    <span>buildcontrol</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-4 bg-white/20 rounded" />
                      <div className="w-4 h-4 bg-white/20 rounded" />
                    </div>
                  </div>
                  {/* App Content */}
                  <div className="p-4 space-y-3">
                    <div className="text-xs text-primary font-medium">Project Status</div>
                    <div className="grid grid-cols-3 gap-2">
                      {['Daily Work', 'Tasks', 'Reports'].map((item) => (
                        <div key={item} className="bg-card p-2 rounded-lg text-center">
                          <div className="w-8 h-8 mx-auto mb-1 bg-accent/20 rounded-lg flex items-center justify-center">
                            <div className="w-4 h-4 bg-accent rounded" />
                          </div>
                          <div className="text-xs text-foreground">{item}</div>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {['Inventory', 'Payments', 'Chat'].map((item) => (
                        <div key={item} className="bg-card p-2 rounded-lg text-center">
                          <div className="w-8 h-8 mx-auto mb-1 bg-primary/20 rounded-lg flex items-center justify-center">
                            <div className="w-4 h-4 bg-primary rounded" />
                          </div>
                          <div className="text-xs text-foreground">{item}</div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-card p-3 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-foreground">Progress</span>
                        <span className="text-xs text-accent">78%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-accent/20 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

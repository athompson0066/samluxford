import { Brain, Link, Heart, ArrowLeft } from 'lucide-react';

export function ServicesView({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const services = [
    {
      title: 'Cognitive Behavioural Therapy (CBT)',
      icon: Brain,
      description: 'A structured, goal-oriented approach focused on identifying and shifting thought patterns that impact your feelings and behaviors.',
      tags: ['Anxiety', 'Depression', 'Habit Change']
    },
    {
      title: 'Integrative Therapy',
      icon: Link,
      description: 'Drawing from various psychotherapeutic traditions to provide a flexible framework that addresses the whole person—mind, body, and spirit.',
      tags: ['Holistic', 'Adaptive']
    },
    {
      title: 'Person-Centered',
      icon: Heart,
      description: 'Creating a non-judgmental, empathetic environment where you are the expert on your own life, fostering self-discovery and personal growth.',
      tags: ['Empathy', 'Self-Growth']
    }
  ];

  return (
    <div className="pt-20 pb-20 px-5">
      <section className="space-y-4 mb-8">
        <div className="w-full h-auto aspect-video rounded-xl overflow-hidden mb-4">
          <img
            alt="Tranquil workspace"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuByCbxX3IKJ9cwrGtv80f5AU3F6lnIOEbIEVM0sKWJdfUJG2BS8aMx9sZ-hYAerdT_JDR4N3vNWJRXsgk0yV_bCJuuI5n2fWKAuMrTL4KxJBxOzO5R8jnsMUHVWX8xrUv1S6sgKKlg5Omg426g579rXWhvG2909I6CQ0YK7f4VwspthFGXSRTFowvuqu4glogFIPUXFF7NEdv34pwBA6wL9kGghv7GzwAxQI7OI3dTJa0qrixKsACu0Vf6Fe8pVLrF7xZex8FDulPAT"
          />
        </div>
        <h2 className="font-headline text-3xl">Therapeutic Approaches</h2>
        <p className="font-body text-secondary">
          Everyone's journey is unique. I integrate multiple therapeutic models to create a safe, personalized space tailored to your emotional well-being and growth.
        </p>
      </section>

      <section className="space-y-4">
        {services.map((service, i) => (
          <div key={i} className="bg-[#ffffff] p-5 rounded-xl border border-outline flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white">
                <service.icon size={20} />
              </div>
              <h3 className="font-headline text-lg">{service.title}</h3>
            </div>
            <p className="font-body text-secondary">{service.description}</p>
            <div className="flex flex-wrap gap-2">
              {service.tags.map(tag => (
                <span key={tag} className="bg-[#f4f4f4] text-secondary px-3 py-1 rounded-full text-xs font-body">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-primary-container rounded-xl p-6 text-center space-y-4 mt-8">
        <h4 className="font-headline text-xl text-white">Unsure where to start?</h4>
        <p className="font-body text-white opacity-90">We can discuss the best approach for you during a free 15-minute consultation.</p>
        <button className="w-full h-12 bg-white text-primary font-body rounded-lg uppercase font-bold text-sm tracking-wide">Book Initial Consultation</button>
      </section>

      <div className="pt-6 pb-6 text-center">
        <button onClick={() => setActiveTab('Home')} className="flex items-center justify-center gap-2 text-secondary hover:text-primary-container w-full">
          <ArrowLeft size={16} /> Back to Home
        </button>
      </div>
    </div>
  );
}

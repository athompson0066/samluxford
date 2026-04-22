import { Calendar, Flower2, Instagram, Globe, Phone, Mail, MapPin, MessageCircle, Twitter, Linkedin, Facebook } from 'lucide-react';

export function HomeView({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  return (
    <div className="pt-20 pb-20 px-5">
      <section className="flex flex-col items-center text-center space-y-4 mb-8">
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-primary-container p-1 bg-surface-container-lowest">
          <img
            alt="Sam Luxford"
            className="w-full h-full object-cover rounded-full"
            src="https://www.samluxfordtherapy.com/wp-content/uploads/2021/02/Sam.png"
          />
        </div>
        <div className="space-y-1">
          <h2 className="font-headline text-2xl text-on-surface">Sam Luxford</h2>
          <p className="font-body text-sm text-primary-container tracking-wider uppercase font-semibold">Psychotherapist & Counsellor</p>
        </div>
        <p className="font-body text-lg text-secondary max-w-xs mx-auto">
          Helping you navigate life's transitions with empathy, grounded support, and professional clarity.
        </p>
      </section>

      <section className="flex flex-col space-y-3">
        <button onClick={() => setActiveTab('Book')} className="flex items-center justify-between p-4 bg-primary-container rounded-xl text-on-primary w-full text-left">
          <div className="flex flex-col">
            <span className="text-xs uppercase opacity-90">Available for intake</span>
            <span className="font-headline text-lg">Book a Discovery Call</span>
          </div>
          <Calendar />
        </button>

        <button onClick={() => setActiveTab('Services')} className="flex items-center space-x-4 p-4 bg-[#ffffff] border border-outline rounded-xl w-full text-left">
          <Flower2 className="text-primary-container" size={28} />
          <div className="flex flex-col flex-grow">
            <span className="font-headline text-lg text-on-surface">View Therapy Services</span>
            <span className="font-body text-sm text-secondary">Individual & Couples Therapy</span>
          </div>
        </button>

        <div className="grid grid-cols-3 gap-3">
          <a href="https://www.instagram.com/samluxfordhypnotherapy" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 bg-[#ffffff] border border-outline rounded-xl">
            <Instagram className="text-primary-container mb-1" size={20} />
            <span className="font-body text-[10px]">Instagram</span>
          </a>
          <a href="https://twitter.com/slhypnotherapy" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 bg-[#ffffff] border border-outline rounded-xl">
            <Twitter className="text-primary-container mb-1" size={20} />
            <span className="font-body text-[10px]">Twitter</span>
          </a>
          <a href="https://www.linkedin.com/in/samluxfordhypnotherapy/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 bg-[#ffffff] border border-outline rounded-xl">
            <Linkedin className="text-primary-container mb-1" size={20} />
            <span className="font-body text-[10px]">LinkedIn</span>
          </a>
          <a href="https://www.facebook.com/solutionfocusedhypnotherapy/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 bg-[#ffffff] border border-outline rounded-xl">
            <Facebook className="text-primary-container mb-1" size={20} />
            <span className="font-body text-[10px]">Facebook</span>
          </a>
          <a href="https://wa.me/7867936505" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 bg-[#ffffff] border border-outline rounded-xl">
            <MessageCircle className="text-primary-container mb-1" size={20} />
            <span className="font-body text-[10px]">WhatsApp</span>
          </a>
          <a href="https://www.samluxfordtherapy.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 bg-[#ffffff] border border-outline rounded-xl">
            <Globe className="text-primary-container mb-1" size={20} />
            <span className="font-body text-[10px]">Website</span>
          </a>
        </div>

        <div className="pt-4 pb-4">
          <h3 className="font-body text-xs text-tertiary mb-3 uppercase tracking-widest pl-1">Direct Contact</h3>
          <div className="bg-[#ffffff] border border-outline rounded-xl divide-y divide-outline">
            <a className="flex items-center space-x-4 p-4" href="tel:07867936505">
              <Phone className="text-primary-container" size={20} />
              <span className="font-body text-secondary">07867 936505</span>
            </a>
            <a className="flex items-center space-x-4 p-4" href="mailto:sam@samluxfordtherapy.com">
              <Mail className="text-primary-container" size={20} />
              <span className="font-body text-secondary">sam@samluxfordtherapy.com</span>
            </a>
            <div className="flex items-center space-x-4 p-4">
              <MapPin className="text-primary-container" size={20} />
              <span className="font-body text-secondary">Central London & Remote</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center pb-8">
            {['Anxiety', 'CBT', 'Relationships', 'Life Transitions'].map(tag => (
                <span key={tag} className="px-4 py-1 bg-surface-container border border-outline rounded-full font-body text-xs text-secondary">{tag}</span>
            ))}
        </div>
      </section>
    </div>
  );
}

import { ArrowRight, ShieldCheck } from 'lucide-react';

export function BookingView() {
  return (
    <div className="pt-20 pb-20 px-5">
      <section className="mb-8">
        <div className="relative w-full h-48 rounded-xl overflow-hidden mb-6">
          <img
            alt="Tranquil workspace"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8fiA0JxXrRa5J-hRHFVp0x5BR_bYs6HCpOyoovhuaXd1aSXSEp6-v0FFsgo12xha9wLAAomcdSE0VAwXhhzY3y90e8yEU8hjHaoe4c6nU81pr4NghWsVyzkFEvNm2upZcSrWBoS-2XIBaQFcMbYPRmuAAyDE56hmIf29PDzjO523xbY50EM8-GRURRoUqvh7J_GwqTntlQjtNK827uK9LmhfXJOl_qfmLaFkYW7sZsDbAUvaQC57A6WOsAlLK2F3S0KtzFtR9tuHl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          <div className="absolute bottom-4 left-6">
            <h2 className="font-headline text-2xl text-white">Book a Session</h2>
          </div>
        </div>
        <p className="font-body text-secondary leading-relaxed">
          Taking the first step is often the most courageous part of the journey. Share your details below, and I'll reach out to find a time that works for you.
        </p>
      </section>

      <section className="bg-[#ffffff] border border-outline rounded-xl p-6">
        <form className="space-y-4">
          <div className="space-y-1">
            <label className="font-body text-xs text-secondary" htmlFor="full_name">Full Name</label>
            <input className="w-full h-12 px-4 bg-[#f4f4f4] border border-outline rounded-lg focus:border-primary-container outline-none" id="full_name" placeholder="Enter your name" />
          </div>
          <div className="space-y-1">
            <label className="font-body text-xs text-secondary" htmlFor="email_address">Email Address</label>
            <input className="w-full h-12 px-4 bg-[#f4f4f4] border border-outline rounded-lg focus:border-primary-container outline-none" id="email_address" placeholder="you@example.com" />
          </div>
          <div className="space-y-1">
            <label className="font-body text-xs text-secondary" htmlFor="message">Message or Enquiry</label>
            <textarea className="w-full p-4 bg-[#f4f4f4] border border-outline rounded-lg focus:border-primary-container outline-none resize-none" id="message" placeholder="How can I help you?" rows={4}></textarea>
          </div>
          <div className="flex items-start gap-3 py-2">
            <ShieldCheck className="text-primary-container" size={20} />
            <p className="text-xs text-tertiary leading-snug">
              Your information is kept strictly confidential and used only for scheduling purposes.
            </p>
          </div>
          <button className="w-full h-12 bg-primary-container text-white font-headline text-lg rounded-lg flex justify-center items-center gap-2" type="submit">
            Book Appointment
            <ArrowRight size={18} />
          </button>
        </form>
      </section>
    </div>
  );
}

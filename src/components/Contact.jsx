
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  MapPin,

} from "lucide-react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const service = formData.get("service");
    const message = formData.get("message");

    const whatsappMessage = `
Hello Aman Estate!

I would like to discuss a project with you.

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}

Project Details:
${message}
    `;

    const whatsappNumber = "91XXXXXXXX";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section
      id="contact"
      className="bg-[#EAE3D8] px-[5%] py-20 md:px-[6%] md:py-28"
    >
      <div className="mx-auto max-w-[1600px]">

        <div className="mb-14 md:mb-20">
          <span className="mb-5 block text-[10px] font-medium uppercase tracking-[0.3em] text-[#987C60]">
            Get In Touch
          </span>

          <h2 className="font-serif text-5xl leading-[1.05] tracking-tight text-[#29251F] md:text-7xl">
            Let's Create
            <br />
            <span className="italic text-[#987C60]">
              Something Timeless.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] shadow-xl lg:grid-cols-[0.85fr_1.15fr]">

          <div className="relative flex flex-col justify-between overflow-hidden bg-[#292923] p-8 text-white md:p-12">

            <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-12 -top-8 h-56 w-56 rounded-full border border-white/10" />

            <div className="relative z-10">
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                Contact Information
              </span>

              <h3 className="mt-8 max-w-sm font-serif text-4xl leading-tight md:text-5xl">
                Every great space begins with a conversation.
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
                Tell us about your vision. We'd love to understand your ideas
                and explore how we can bring them to life.
              </p>
            </div>

            <div className="relative z-10 mt-16 space-y-7">

              <a
                href="mailto:hello@amanestate.com"
                className="flex items-center gap-4 text-sm text-white/80 transition hover:text-[#C1A58A]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20">
                  <Mail size={17} />
                </span>
                hello@amanestate.com
              </a>

              <a
                href="tel:+910000000000"
                className="flex items-center gap-4 text-sm text-white/80 transition hover:text-[#C1A58A]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20">
                  <Phone size={17} />
                </span>
                +91 00000 00000
              </a>

              <div className="flex items-center gap-4 text-sm text-white/80">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20">
                  <MapPin size={17} />
                </span>
                India
              </div>
            </div>

            <div className="relative z-10 mt-16 flex items-center justify-between border-t border-white/15 pt-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
                Follow Our Journey
              </span>

              
            </div>
          </div>

          <div className="bg-[#FBFAF7] p-8 md:p-12 lg:p-14">

            <div className="mb-10 flex items-center justify-between">
              <h3 className="font-serif text-3xl text-[#29251F]">
                Tell Us About Your Project
              </h3>

              <ArrowUpRight className="text-[#987C60]" size={22} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <label className="mb-3 block text-[10px] uppercase tracking-[0.2em] text-[#71685D]">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                    className="w-full border-b border-[#29251F]/20 bg-transparent pb-4 text-sm text-[#29251F] outline-none transition placeholder:text-[#AAA39A] focus:border-[#987C60]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-[10px] uppercase tracking-[0.2em] text-[#71685D]">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="w-full border-b border-[#29251F]/20 bg-transparent pb-4 text-sm text-[#29251F] outline-none transition placeholder:text-[#AAA39A] focus:border-[#987C60]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <label className="mb-3 block text-[10px] uppercase tracking-[0.2em] text-[#71685D]">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 00000 00000"
                    className="w-full border-b border-[#29251F]/20 bg-transparent pb-4 text-sm text-[#29251F] outline-none transition placeholder:text-[#AAA39A] focus:border-[#987C60]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-[10px] uppercase tracking-[0.2em] text-[#71685D]">
                    Service Required *
                  </label>

                  <select
                    name="service"
                    defaultValue=""
                    required
                    className="w-full border-b border-[#29251F]/20 bg-transparent pb-4 text-sm text-[#71685D] outline-none focus:border-[#987C60]"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option value="Architecture">Architecture</option>
                    <option value="Interior Design">Interior Design</option>
                    <option value="Landscape Design">Landscape Design</option>
                    <option value="Space Planning">Space Planning</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-3 block text-[10px] uppercase tracking-[0.2em] text-[#71685D]">
                  Tell Us About Your Vision *
                </label>

                <textarea
                  name="message"
                  placeholder="Describe your project, ideas and expectations..."
                  rows={4}
                  required
                  className="w-full resize-none border-b border-[#29251F]/20 bg-transparent pb-4 text-sm text-[#29251F] outline-none transition placeholder:text-[#AAA39A] focus:border-[#987C60]"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between rounded-full bg-[#292923] px-7 py-4 text-sm text-white transition hover:bg-[#987C60]"
              >
                Send Inquiry on WhatsApp

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#292923] transition-transform group-hover:translate-x-1">
                  <ArrowRight size={17} />
                </span>
              </button>

              <p className="text-center text-[10px] leading-5 text-[#8B8378]">
                Your inquiry will open directly in WhatsApp. You can review
                your message before sending it.
              </p>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

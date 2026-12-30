import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Clock, Instagram } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    instagram: '',
    projectType: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Web3Forms API - Free email service
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: '86bd653d-b074-4807-a30e-40fee23b7221', // Actual key preserved
          name: formData.name,
          email: formData.email,
          instagram: formData.instagram,
          project_type: formData.projectType,
          message: formData.message,
          from_name: 'Lyric Video Makers Website',
          subject: `New Project Inquiry from ${formData.name}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Message sent! We'll get back to you within 24 hours.");
        setFormData({ name: '', email: '', instagram: '', projectType: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      toast.error('Failed to send message. Please email us directly at Lyricvideo.submissions@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[80px] pointer-events-none -translate-x-1/3 translate-y-1/3" />

      <div className="container-custom max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-[1fr,400px] gap-8 lg:gap-16 items-start">

          {/* Left Column: Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <div className="mb-8">
              <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">collaborate</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Start a Project</h2>
              <p className="text-muted-foreground text-lg">
                Have a song ready? Let's create visuals that amplify your music.
                Fill out the details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-card/30 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all focus:bg-white/10"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all focus:bg-white/10"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="instagram" className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Instagram Handle</label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground">
                      <Instagram size={18} />
                    </span>
                    <input
                      type="text"
                      id="instagram"
                      name="instagram"
                      value={formData.instagram}
                      onChange={handleChange}
                      className="w-full pl-12 pr-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all focus:bg-white/10"
                      placeholder="@yourhandle"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="projectType" className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Project Type</label>
                  <div className="relative">
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all focus:bg-white/10 appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-neutral-900">Select a package</option>
                      <option value="basic" className="bg-neutral-900">Basic Video - $40</option>
                      <option value="premium" className="bg-neutral-900">Premium Video - $60</option>
                      <option value="animated" className="bg-neutral-900">Animated Music Video - $150</option>
                      <option value="custom" className="bg-neutral-900">Custom Project</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Tell Me About Your Project</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none focus:bg-white/10"
                  placeholder="Share details about your song, style preferences, and any inspiration..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-gradient-to-r from-primary to-purple-600 text-white font-bold text-lg rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-[1.01] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send size={20} className="ml-1" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right Column: Direct Connect Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-4 lg:pt-32"
          >
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2 pl-1">Direct Channels</h3>

            {/* Email Card */}
            <a href="mailto:Lyricvideo.submissions@gmail.com" className="group p-6 rounded-2xl bg-card/40 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:bg-card/60 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Email Us</h4>
                <p className="text-sm text-muted-foreground group-hover:text-white transition-colors break-all">Lyricvideo.submissions@gmail.com</p>
                <span className="text-xs text-primary mt-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Send an email &rarr;
                </span>
              </div>
            </a>

            {/* Instagram Card */}
            <a
              href="https://instagram.com/lyricvideomakers"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl bg-card/40 border border-white/5 hover:border-pink-500/50 transition-all duration-300 hover:bg-card/60 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform">
                <Instagram size={24} />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">DM us on Instagram</h4>
                <p className="text-sm text-muted-foreground group-hover:text-white transition-colors">@lyricvideomakers_</p>
                <span className="text-xs text-pink-500 mt-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Visit Profile &rarr;
                </span>
              </div>
            </a>

            {/* Trust Badge */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 text-center">
              <div className="flex justify-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map(i => <svg key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="font-bold text-white mb-1">Trusted by 200+ Artists</p>
              <p className="text-xs text-muted-foreground">We typically reply within 2 hours.</p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

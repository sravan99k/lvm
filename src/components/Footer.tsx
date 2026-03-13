import { motion } from 'framer-motion';
import { Instagram, Mail, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container-custom max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          {/* Copyright */}
          <div className="flex justify-center pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              © {new Date().getFullYear()} Lyric Video Makers. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

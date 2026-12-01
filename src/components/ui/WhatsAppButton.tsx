'use client';

import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { contactConfig } from '@/config/contact';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={contactConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a REALINOV por WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-shadow hover:shadow-xl md:bottom-6 md:right-6"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2.2} />
    </motion.a>
  );
}
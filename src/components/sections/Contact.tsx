'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { contactConfig } from '@/config/contact';

const projectTypes = [
  'Sitio web',
  'Tienda virtual',
  'Software empresarial',
  'Aplicación web o móvil',
  'Automatización e IA',
  'API o integración',
  'Otro',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');


  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get('name') ?? '').trim(),
      company: String(formData.get('company') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      projectType: String(formData.get('projectType') ?? ''),
      message: String(formData.get('message') ?? '').trim(),
    };

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'No fue posible enviar tu solicitud.'
        );
      }

      form.reset();
      setSubmitted(true);
    } catch (error) {
      console.error('Error al enviar el formulario:', error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Ocurrió un error al enviar tu solicitud. Inténtalo nuevamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <section
      id="contacto"
      className="relative overflow-hidden border-t border-white/[0.05] py-24 sm:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-realinov-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-realinov-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-realinov-primary/20 bg-realinov-primary/10 px-4 py-2 text-sm font-semibold text-realinov-accent">
            Hablemos
          </span>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-realinov-foreground sm:text-4xl lg:text-5xl">
            Cuéntanos qué quieres transformar.
          </h2>

          <p className="mt-6 text-base leading-8 text-realinov-muted sm:text-lg">
            ¿Buscas desarrollar software a medida, crear una aplicación,
            automatizar procesos o mejorar la gestión de tu empresa? Cuéntanos
            qué necesitas y analizaremos contigo una solución tecnológica
            alineada con tus objetivos.
          </p>
        </motion.div>

        {/* Contact layout */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.07] bg-realinov-surface p-8 sm:p-10"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-realinov-accent">
                Soluciones para tu empresa
              </p>

              <h3 className="mt-5 text-2xl font-bold leading-relaxed text-realinov-foreground sm:text-3xl">
                Conversemos sobre el próximo paso de tu negocio.
              </h3>

              <p className="mt-5 text-sm leading-7 text-realinov-muted sm:text-base">
                Cuéntanos qué procesos quieres mejorar, qué problema necesitas resolver o qué solución digital deseas desarrollar. Evaluaremos tus necesidades para definir el camino adecuado.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-realinov-primary/10">
                  <MessageCircle
                    size={20}
                    className="text-realinov-accent"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold text-realinov-foreground">
                    Conversación inicial
                  </p>

                  <p className="mt-1 text-xs text-realinov-muted">
                    Analizamos tus necesidades antes de diseñar una solución.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-realinov-primary/10">
                  <Mail size={20} className="text-realinov-accent" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-realinov-foreground">
                    Propuesta adecuada
                  </p>

                  <p className="mt-1 text-xs text-realinov-muted">
                    Identificamos las alternativas tecnológicas adecuadas.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-realinov-primary/10">
                  <CheckCircle2
                    size={20}
                    className="text-realinov-accent"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold text-realinov-foreground">
                    Solución orientada al negocio
                  </p>

                  <p className="mt-1 text-xs text-realinov-muted">
                    Soluciones enfocadas en los objetivos de tu empresa.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <a
                href={contactConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-realinov-accent/40 hover:bg-white/[0.05]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-realinov-accent/10 text-realinov-accent">
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Escríbenos por WhatsApp
                  </p>

                  <p className="mt-1 text-sm text-realinov-muted">
                    Hablemos sobre tu proyecto o necesidad empresarial.
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${contactConfig.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-realinov-primary/40 hover:bg-white/[0.05]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-realinov-primary/10 text-realinov-primary">
                  <Mail className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Escríbenos por correo
                  </p>

                  <p className="mt-1 text-sm text-realinov-muted">
                    {contactConfig.email}
                  </p>
                </div>
              </a>
            </div>

          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl border border-white/[0.07] bg-realinov-surface p-8 sm:p-10"
          >
            {submitted ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-realinov-primary/10">
                  <CheckCircle2
                    size={32}
                    className="text-realinov-accent"
                  />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-realinov-foreground">
                  Información recibida correctamente
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-realinov-muted">
                  Gracias por contactar a REALINOV. Revisaremos los detalles de tu
                  proyecto y nos pondremos en contacto contigo para conversar sobre
                  los siguientes pasos.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setErrorMessage('');
                  }}
                  className="mt-7 text-sm font-semibold text-realinov-accent transition-colors hover:text-white"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-realinov-foreground"
                    >
                      Nombre completo
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Tu nombre"
                      className="w-full rounded-xl border border-white/[0.08] bg-realinov-background px-4 py-3.5 text-sm text-realinov-foreground outline-none transition-all placeholder:text-realinov-muted/60 focus:border-realinov-primary focus:ring-2 focus:ring-realinov-primary/10"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-medium text-realinov-foreground"
                    >
                      Empresa o negocio
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Nombre de tu empresa o negocio"
                      className="w-full rounded-xl border border-white/[0.08] bg-realinov-background px-4 py-3.5 text-sm text-realinov-foreground outline-none transition-all placeholder:text-realinov-muted/60 focus:border-realinov-primary focus:ring-2 focus:ring-realinov-primary/10"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-realinov-foreground"
                    >
                      Correo electrónico
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="correo@empresa.com"
                      className="w-full rounded-xl border border-white/[0.08] bg-realinov-background px-4 py-3.5 text-sm text-realinov-foreground outline-none transition-all placeholder:text-realinov-muted/60 focus:border-realinov-primary focus:ring-2 focus:ring-realinov-primary/10"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-realinov-foreground"
                    >
                      WhatsApp / Teléfono
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+57 300 000 0000"
                      className="w-full rounded-xl border border-white/[0.08] bg-realinov-background px-4 py-3.5 text-sm text-realinov-foreground outline-none transition-all placeholder:text-realinov-muted/60 focus:border-realinov-primary focus:ring-2 focus:ring-realinov-primary/10"
                    />
                  </div>
                </div>

                {/* Project type */}
                <div>
                  <label
                    htmlFor="projectType"
                    className="mb-2 block text-sm font-medium text-realinov-foreground"
                  >
                    ¿Qué solución tecnológica necesitas?
                  </label>

                  <select
                    id="projectType"
                    name="projectType"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-white/[0.08] bg-realinov-background px-4 py-3.5 text-sm text-realinov-foreground outline-none transition-all focus:border-realinov-primary focus:ring-2 focus:ring-realinov-primary/10"
                  >
                    <option value="" disabled>
                      Selecciona una opción
                    </option>

                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-realinov-foreground"
                  >
                    Describe tu proyecto o necesidad
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Cuéntanos qué hace tu empresa, qué problema quieres resolver y qué te gustaría mejorar o desarrollar."
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-realinov-background px-4 py-3.5 text-sm leading-6 text-realinov-foreground outline-none transition-all placeholder:text-realinov-muted/60 focus:border-realinov-primary focus:ring-2 focus:ring-realinov-primary/10"
                  />
                </div>
                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                  >
                    {errorMessage}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-realinov-primary px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-realinov-primary/90 hover:shadow-lg hover:shadow-realinov-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Enviando solicitud...' : 'Enviar solicitud'}

                  <Send
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                <p className="text-center text-xs leading-5 text-realinov-muted">
                  La información proporcionada será utilizada únicamente para
                  dar seguimiento a tu solicitud.
                </p>
              </form>
            )}
          </motion.div>
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-16 max-w-3xl text-center"
        >
          <p className="text-lg font-medium text-realinov-foreground">
            ¿Prefieres hablar directamente?
          </p>

          <p className="mt-2 text-sm text-realinov-muted">
            También puedes contactarnos directamente para conversar sobre
            desarrollo de software, aplicaciones, automatización y soluciones
            tecnológicas para tu empresa.
          </p>

          <a
            href={`mailto:${contactConfig.email}`}
            className="transition-colors hover:text-white"
          >
            {contactConfig.email}
          </a>
          <a
            href={contactConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
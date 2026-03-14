import { FormEvent, useEffect, useState } from "react";
import { Clock3, MapPin, Phone } from "lucide-react";
import { menuContent } from "@/data/menuContent";
import { googlePlaceMock } from "@/data/googlePlaceMock";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { MenuKey } from "@/types/menu";

interface DynamicContentCardProps {
  activeSection: MenuKey;
  onNavigate: (key: MenuKey) => void;
}

const CONTENT_TRANSITION_VARIANTS = [
  "animate-content-in-right",
  "animate-content-in-left",
  "animate-content-in-up",
  "animate-content-in-down",
  "animate-content-fade-cross",
];

const formatOpenLabel = (openNow: boolean, nextOpenTime?: string) => {
  if (openNow) return "Aberto agora";
  if (!nextOpenTime) return "Consulte horários";

  const nextDate = new Date(nextOpenTime);
  if (Number.isNaN(nextDate.getTime())) return "Consulte horários";

  const formatted = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(nextDate);

  return `Abre em ${formatted}`;
};

export function DynamicContentCard({ activeSection, onNavigate }: DynamicContentCardProps) {
  const content = menuContent[activeSection];
  const isContactSection = activeSection === "contato";
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [shouldOpenScheduleAfterContactNavigation, setShouldOpenScheduleAfterContactNavigation] = useState(false);
  const [transitionClass, setTransitionClass] = useState("animate-content-fade-cross");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [whatsAppData, setWhatsAppData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const contactBenefitsFromMock = [
    googlePlaceMock.formattedAddress ? `Endereço: ${googlePlaceMock.formattedAddress}` : null,
    googlePlaceMock.nationalPhoneNumber ? `Telefone: ${googlePlaceMock.nationalPhoneNumber}` : null,
    ...(googlePlaceMock.currentOpeningHours?.weekdayDescriptions ?? []),
  ].filter((item): item is string => Boolean(item));

  const benefitsToRender = isContactSection ? contactBenefitsFromMock : content.benefits;
  const openStatusLabel = formatOpenLabel(
    Boolean(googlePlaceMock.currentOpeningHours?.openNow),
    googlePlaceMock.currentOpeningHours?.nextOpenTime,
  );
  const shouldOpenScheduleModal = content.cta?.label === "Agendar Consulta";
  const shouldOpenWhatsAppModal =
    Boolean(content.cta?.href?.includes("wa.me")) ||
    Boolean(content.cta?.label?.toLowerCase().includes("whatsapp"));

  const handleSubmitSchedule = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = "Agendamento de Consulta - Provietti Odontologia";
    const body = [
      `Nome: ${formData.name}`,
      `E-mail: ${formData.email}`,
      `Telefone: ${formData.phone || "Não informado"}`,
      "",
      "Mensagem:",
      formData.message,
    ].join("\n");

    const mailtoUrl = `mailto:contato@provietti.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setIsScheduleModalOpen(false);
  };

  useEffect(() => {
    if (isContactSection && shouldOpenScheduleAfterContactNavigation) {
      setIsScheduleModalOpen(true);
      setShouldOpenScheduleAfterContactNavigation(false);
    }
  }, [isContactSection, shouldOpenScheduleAfterContactNavigation]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * CONTENT_TRANSITION_VARIANTS.length);
    setTransitionClass(CONTENT_TRANSITION_VARIANTS[randomIndex]);
  }, [activeSection]);

  const handleSubmitWhatsApp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const targetPhone = googlePlaceMock.internationalPhoneNumber?.replace(/\D/g, "") ?? "";

    const text = [
      "Olá, gostaria de falar com a Provietti Odontologia.",
      `Nome: ${whatsAppData.name}`,
      `Telefone: ${whatsAppData.phone || "Não informado"}`,
      "Mensagem:",
      whatsAppData.message,
    ].join("\n");

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setIsWhatsAppModalOpen(false);
  };

  return (
    <div key={activeSection} className={`${transitionClass} w-[90%] max-w-2xl`}>
      <div className="glass-panel rounded-xl shadow-soft p-6 sm:p-8 md:p-10">
        <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl text-balance">
          {content.title}
        </h1>

        {content.subtitle && (
          <p className="mt-2 font-body text-sm font-medium tracking-wide text-muted-foreground sm:text-base">
            {content.subtitle}
          </p>
        )}

        <div className="mt-4 h-px w-16 bg-primary/40" />

        <p className="mt-5 font-body text-sm leading-relaxed text-foreground/80 sm:text-base">
          {content.body}
        </p>

        {!isContactSection && benefitsToRender && benefitsToRender.length > 0 && (
          <ul className="mt-5 space-y-2">
            {benefitsToRender.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-2 font-body text-sm text-foreground/75 sm:text-base"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </ul>
        )}

        {isContactSection && (
          <div className="mt-5 rounded-xl border border-border/70 bg-card/85 p-4 shadow-card-shadow sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {googlePlaceMock.formattedAddress && (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                  <MapPin className="h-3.5 w-3.5" />
                  {googlePlaceMock.formattedAddress}
                </span>
              )}

              {googlePlaceMock.nationalPhoneNumber && (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                  <Phone className="h-3.5 w-3.5" />
                  {googlePlaceMock.nationalPhoneNumber}
                </span>
              )}
            </div>

            <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
              <Clock3 className="h-3.5 w-3.5" />
              {openStatusLabel}
            </div>

            {googlePlaceMock.currentOpeningHours?.weekdayDescriptions &&
              googlePlaceMock.currentOpeningHours.weekdayDescriptions.length > 0 && (
                <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                  {googlePlaceMock.currentOpeningHours.weekdayDescriptions.map((line, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-background/70 px-2.5 py-1.5 text-xs text-foreground/80 sm:text-sm"
                    >
                      {line}
                    </span>
                  ))}
                </div>
              )}
          </div>
        )}

        {content.cta && (
          <>
            {shouldOpenScheduleModal ? (
              <button
                type="button"
                onClick={() => {
                  onNavigate("contato");
                  setShouldOpenScheduleAfterContactNavigation(true);
                }}
                className="mt-6 inline-flex items-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {content.cta.label}
              </button>
            ) : shouldOpenWhatsAppModal ? (
              <button
                type="button"
                onClick={() => setIsWhatsAppModalOpen(true)}
                className="mt-6 inline-flex items-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {content.cta.label}
              </button>
            ) : (
              <a
                href={content.cta.href}
                target={content.cta.href.startsWith("http") ? "_blank" : undefined}
                rel={content.cta.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="mt-6 inline-flex items-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {content.cta.label}
              </a>
            )}
          </>
        )}
      </div>

      <Dialog open={isScheduleModalOpen} onOpenChange={setIsScheduleModalOpen}>
        <DialogContent
          overlayClassName="bg-black/45 backdrop-blur-sm data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
          className="w-[92vw] max-w-xl border border-white/20 bg-background/95 p-0 shadow-2xl"
        >
          <DialogHeader className="border-b border-border/70 px-5 py-4">
            <DialogTitle>Agendar Consulta</DialogTitle>
            <DialogDescription>Preencha os dados para enviar sua solicitação por e-mail.</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitSchedule} className="space-y-3 px-5 py-4">
            <input
              type="text"
              required
              placeholder="Nome completo"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <input
              type="email"
              required
              placeholder="Seu e-mail"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <input
              type="tel"
              placeholder="Telefone (opcional)"
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <textarea
              required
              rows={5}
              placeholder="Descreva o melhor horário e o motivo da consulta"
              value={formData.message}
              onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
              className="w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Enviar por e-mail
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isWhatsAppModalOpen} onOpenChange={setIsWhatsAppModalOpen}>
        <DialogContent
          overlayClassName="bg-black/45 backdrop-blur-sm data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
          className="w-[92vw] max-w-xl border border-white/20 bg-background/95 p-0 shadow-2xl"
        >
          <DialogHeader className="border-b border-border/70 px-5 py-4">
            <DialogTitle>Enviar Mensagem no WhatsApp</DialogTitle>
            <DialogDescription>Preencha os dados para iniciar o contato no WhatsApp.</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitWhatsApp} className="space-y-3 px-5 py-4">
            <input
              type="text"
              required
              placeholder="Nome completo"
              value={whatsAppData.name}
              onChange={(e) => setWhatsAppData((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <input
              type="tel"
              placeholder="Telefone para retorno (opcional)"
              value={whatsAppData.phone}
              onChange={(e) => setWhatsAppData((prev) => ({ ...prev, phone: e.target.value }))}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <textarea
              required
              rows={5}
              placeholder="Digite sua mensagem"
              value={whatsAppData.message}
              onChange={(e) => setWhatsAppData((prev) => ({ ...prev, message: e.target.value }))}
              className="w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Abrir WhatsApp
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

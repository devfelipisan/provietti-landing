import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Phone, Quote, Star } from "lucide-react";
import { testimonials as mockTestimonials } from "@/data/menuContent";
import { googlePlaceMock } from "@/data/googlePlaceMock";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface GoogleReview {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  publishTime?: string;
  googleMapsUri?: string;
  text?: {
    text?: string;
  };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
}

interface GooglePlaceDetailsResponse {
  displayName?: {
    text?: string;
  };
  rating?: number;
  userRatingCount?: number;
  shortFormattedAddress?: string;
  nationalPhoneNumber?: string;
  currentOpeningHours?: {
    openNow?: boolean;
    nextOpenTime?: string;
    weekdayDescriptions?: string[];
  };
  googleMapsLinks?: {
    placeUri?: string;
    writeAReviewUri?: string;
    reviewsUri?: string;
  };
  reviews?: GoogleReview[];
}

interface SwiperReview {
  id: number;
  name: string;
  text: string;
  rating: number;
  publishedLabel?: string;
  reviewUrl?: string;
}

interface PlaceSummary {
  displayName: string;
  rating: number;
  userRatingCount: number;
  shortFormattedAddress: string;
  nationalPhoneNumber: string;
  openNow: boolean;
  nextOpenTime?: string;
  weekdayDescriptions: string[];
  placeUri?: string;
  reviewsUri?: string;
  writeAReviewUri?: string;
}

const REVIEW_PREVIEW_LIMIT = 220;

const fallbackReviewList: SwiperReview[] = mockTestimonials.map((review) => ({
  id: review.id,
  name: review.name,
  text: review.text,
  rating: review.rating,
}));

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

const getReviewPreview = (text: string) => {
  if (text.length <= REVIEW_PREVIEW_LIMIT) {
    return { previewText: text, isTruncated: false };
  }

  const cropped = text.slice(0, REVIEW_PREVIEW_LIMIT);
  const safeCut = cropped.lastIndexOf(" ");
  const previewBase = safeCut > 140 ? cropped.slice(0, safeCut) : cropped;

  return {
    previewText: `${previewBase}...`,
    isTruncated: true,
  };
};

const mapPlaceSummary = (place: GooglePlaceDetailsResponse): PlaceSummary => ({
  displayName: place.displayName?.text?.trim() || "Provietti Odontologia",
  rating: Math.max(0, Math.min(Math.round(place.rating ?? 0), 5)),
  userRatingCount: place.userRatingCount ?? 0,
  shortFormattedAddress: place.shortFormattedAddress?.trim() || "",
  nationalPhoneNumber: place.nationalPhoneNumber?.trim() || "",
  openNow: Boolean(place.currentOpeningHours?.openNow),
  nextOpenTime: place.currentOpeningHours?.nextOpenTime,
  weekdayDescriptions: place.currentOpeningHours?.weekdayDescriptions ?? [],
  placeUri: place.googleMapsLinks?.placeUri,
  reviewsUri: place.googleMapsLinks?.reviewsUri,
  writeAReviewUri: place.googleMapsLinks?.writeAReviewUri,
});

const mapPlaceReviews = (place: GooglePlaceDetailsResponse): SwiperReview[] => {
  return (place.reviews ?? [])
    .map((review, index): SwiperReview | null => {
      const reviewText = review.text?.text?.trim();
      const reviewName = review.authorAttribution?.displayName?.trim() || review.name?.trim();
      const reviewRating = Math.max(1, Math.min(Math.round(review.rating ?? 0), 5));

      if (!reviewText || !reviewName) return null;

      return {
        id: index + 1,
        name: reviewName,
        text: reviewText,
        rating: reviewRating,
        publishedLabel: review.relativePublishTimeDescription,
        reviewUrl: review.googleMapsUri,
      };
    })
    .filter((review): review is SwiperReview => review !== null);
};

export function TestimonialSwiper() {
  const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim();
  const googlePlaceId = import.meta.env.VITE_GOOGLE_PLACE_ID?.trim();
  const hasGoogleCredentials =
    typeof googleApiKey === "string" &&
    typeof googlePlaceId === "string" &&
    googleApiKey.startsWith("AIza") &&
    googleApiKey.length > 20 &&
    googlePlaceId.length > 10;

  const mockSummary = useMemo(() => mapPlaceSummary(googlePlaceMock), []);
  const mockReviews = useMemo(() => {
    const mapped = mapPlaceReviews(googlePlaceMock);
    return mapped.length > 0 ? mapped : fallbackReviewList;
  }, []);

  const [placeSummary, setPlaceSummary] = useState<PlaceSummary>(mockSummary);
  const [reviews, setReviews] = useState<SwiperReview[]>(mockReviews);
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [activeModal, setActiveModal] = useState<"map" | "review" | null>(null);
  const [textModalReview, setTextModalReview] = useState<SwiperReview | null>(null);

  const total = reviews.length;

  useEffect(() => {
    let isMounted = true;

    const applyMock = () => {
      if (!isMounted) return;
      setPlaceSummary(mockSummary);
      setReviews(mockReviews);
    };

    const fetchGooglePlaceDetails = async () => {
      if (!hasGoogleCredentials) {
        applyMock();
        return;
      }

      try {
        const fieldMask = [
          "displayName",
          "rating",
          "userRatingCount",
          "shortFormattedAddress",
          "nationalPhoneNumber",
          "currentOpeningHours.openNow",
          "currentOpeningHours.nextOpenTime",
          "currentOpeningHours.weekdayDescriptions",
          "googleMapsLinks.placeUri",
          "googleMapsLinks.reviewsUri",
          "googleMapsLinks.writeAReviewUri",
          "reviews.relativePublishTimeDescription",
          "reviews.rating",
          "reviews.text",
          "reviews.publishTime",
          "reviews.googleMapsUri",
          "reviews.authorAttribution",
        ].join(",");

        const response = await fetch(`https://places.googleapis.com/v1/places/${googlePlaceId}`, {
          headers: {
            "X-Goog-Api-Key": googleApiKey,
            "X-Goog-FieldMask": fieldMask,
          },
        });

        if (!response.ok) throw new Error(`Google API status ${response.status}`);

        const data = (await response.json()) as GooglePlaceDetailsResponse;
        const mappedReviews = mapPlaceReviews(data);
        const hasValidReviews = mappedReviews.length > 0;

        if (!isMounted) return;

        setPlaceSummary(mapPlaceSummary(data));
        setReviews(hasValidReviews ? mappedReviews : mockReviews);
      } catch {
        applyMock();
      }
    };

    fetchGooglePlaceDetails();

    return () => {
      isMounted = false;
    };
  }, [googleApiKey, googlePlaceId, hasGoogleCredentials, mockReviews, mockSummary]);

  // touch / drag
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setDragOffset(e.clientX - startX.current);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = e.clientX - startX.current;
    const threshold = 60;

    if (Math.abs(diff) > threshold) {
      diff > 0 ? prev() : next();
    }

    setDragOffset(0);
  };

  const getVisibleCards = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [visible, setVisible] = useState(3);
  useEffect(() => {
    const update = () => setVisible(getVisibleCards());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxStart = Math.max(total - visible, 0);

  const prev = useCallback(() => {
    setCurrent((c) => (c <= 0 ? maxStart : c - 1));
  }, [maxStart]);

  const next = useCallback(() => {
    setCurrent((c) => (c >= maxStart ? 0 : c + 1));
  }, [maxStart]);

  useEffect(() => {
    if (maxStart <= 0) return;

    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, maxStart]);

  useEffect(() => {
    setCurrent((c) => Math.min(c, maxStart));
  }, [maxStart]);

  const totalPages = useMemo(() => maxStart + 1, [maxStart]);
  const slidePercent = 100 / visible;
  const trackTransform = `translateX(calc(-${current * slidePercent}% + ${dragOffset}px))`;
  const openStatusLabel = formatOpenLabel(placeSummary.openNow, placeSummary.nextOpenTime);
  const mapEmbedUrl = useMemo(() => {
    const query = placeSummary.shortFormattedAddress || placeSummary.displayName;
    return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  }, [placeSummary.shortFormattedAddress, placeSummary.displayName]);

  const modalConfig = useMemo(() => {
    if (activeModal === "map") {
      return {
        title: "Localização no Google Maps",
        description: "Visualize a localização da clínica no mapa interativo.",
        iframeSrc: mapEmbedUrl,
        externalUrl: placeSummary.placeUri || placeSummary.reviewsUri,
        externalLabel: "Abrir no Google Maps",
      };
    }

    if (activeModal === "review") {
      return {
        title: "Avaliar no Google",
        description: "Confira a página de avaliações e registre seu feedback.",
        iframeSrc: placeSummary.writeAReviewUri || placeSummary.reviewsUri || mapEmbedUrl,
        externalUrl: placeSummary.writeAReviewUri || placeSummary.reviewsUri,
        externalLabel: "Abrir página de avaliação",
      };
    }

    return null;
  }, [activeModal, mapEmbedUrl, placeSummary.placeUri, placeSummary.reviewsUri, placeSummary.writeAReviewUri]);

  return (
    <section aria-label="Avaliações de clientes" className="mt-auto w-[90%] pb-2">
      <div className="mb-5">
        <h2 className="font-heading text-lg font-semibold text-foreground sm:text-xl md:text-2xl">Avaliações</h2>
      </div>

      <div className="relative">
        <button
          onClick={prev}
          className="absolute -left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-card shadow-card-shadow transition-colors hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:-left-4 sm:h-9 sm:w-9"
          aria-label="Avaliação anterior"
        >
          <ChevronLeft className="h-4 w-4 text-foreground" />
        </button>

        <button
          onClick={next}
          className="absolute -right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-card shadow-card-shadow transition-colors hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:-right-4 sm:h-9 sm:w-9"
          aria-label="Próxima avaliação"
        >
          <ChevronRight className="h-4 w-4 text-foreground" />
        </button>

        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="overflow-hidden touch-pan-y select-none"
        >
          <div
            className={`flex ${isDragging ? "" : "transition-transform duration-500 ease-out"}`}
            style={{ transform: trackTransform }}
          >
            {reviews.map((review) => {
              const { previewText, isTruncated } = getReviewPreview(review.text);
              const canOpenTextModal = isTruncated;

              return (
                <div key={review.id} className="min-w-0 shrink-0 basis-full px-2 sm:basis-1/2 lg:basis-1/3">
                  <article
                    role={canOpenTextModal ? "button" : undefined}
                    tabIndex={canOpenTextModal ? 0 : undefined}
                    aria-label={canOpenTextModal ? `Ler avaliação completa de ${review.name}` : undefined}
                    onClick={canOpenTextModal ? () => setTextModalReview(review) : undefined}
                    onKeyDown={
                      canOpenTextModal
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setTextModalReview(review);
                            }
                          }
                        : undefined
                    }
                    className={`flex h-full flex-col rounded-xl bg-card p-4 shadow-card-shadow transition-shadow sm:p-5 ${
                      canOpenTextModal ? "cursor-pointer hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-ring" : "hover:shadow-soft"
                    }`}
                  >
                    <Quote className="mb-2 h-4 w-4 text-primary/50" />

                    <div className="mb-2 flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${i < review.rating ? "fill-star text-star" : "text-border"}`}
                        />
                      ))}
                    </div>

                    <div className="mb-3 flex-1 rounded-2xl border border-white/30 bg-white/5 px-3 py-3">
                      <p className="font-body text-xs leading-relaxed text-white/95 sm:text-sm">{previewText}</p>
                      {isTruncated && <span className="mt-1 block text-xs text-white/75">Toque para ler completo</span>}
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-3">
                      <div>
                        <p className="font-body text-xs font-semibold text-white/95">{review.name}</p>
                        {review.publishedLabel && (
                          <p className="font-body text-[11px] text-white/75">{review.publishedLabel}</p>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 w-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                i === current ? "bg-foreground/60" : "bg-border"
              }`}
              aria-label={`Ir para avaliação ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-border/70 bg-card/90 p-4 shadow-card-shadow sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
          {placeSummary.shortFormattedAddress && (
            <span className="text-xs text-muted-foreground sm:text-sm">{placeSummary.shortFormattedAddress}</span>
          )}

          {placeSummary.nationalPhoneNumber && (
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground sm:text-sm">
              <Phone className="h-3.5 w-3.5" />
              {placeSummary.nationalPhoneNumber}
            </span>
          )}

          <div className="inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-foreground">
              <Star className="h-4 w-4 fill-star text-star" />
              <strong>{placeSummary.rating.toFixed(1)}</strong>
              <span className="text-muted-foreground">({placeSummary.userRatingCount})</span>
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                placeSummary.openNow ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {openStatusLabel}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {placeSummary.reviewsUri && (
            <button
              type="button"
              onClick={() => setActiveModal("map")}
              className="inline-flex items-center gap-1 rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver no Google
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          )}

         {/*  {placeSummary.writeAReviewUri && (
            <button
              type="button"
              onClick={() => setActiveModal("review")}
              className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Deixar avaliação
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          )} */}
        </div>
      </div>

      <Dialog open={activeModal !== null} onOpenChange={(open) => (!open ? setActiveModal(null) : undefined)}>
        {modalConfig && (
          <DialogContent
            overlayClassName="bg-black/45 backdrop-blur-sm data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
            className="w-[95vw] max-w-5xl gap-0 overflow-hidden border border-white/20 bg-background/95 p-0 shadow-2xl"
          >
            <DialogHeader className="border-b border-border/70 px-5 py-4">
              <DialogTitle>{modalConfig.title}</DialogTitle>
              <DialogDescription>{modalConfig.description}</DialogDescription>
            </DialogHeader>

            <div className="h-[68vh] w-full bg-secondary/30">
              <iframe
                title={modalConfig.title}
                src={modalConfig.iframeSrc}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex items-center justify-end border-t border-border/70 px-5 py-3">
              {modalConfig.externalUrl && (
                <a
                  href={modalConfig.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {modalConfig.externalLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>

      <Dialog open={textModalReview !== null} onOpenChange={(open) => (!open ? setTextModalReview(null) : undefined)}>
        {textModalReview && (
          <DialogContent
            overlayClassName="bg-black/45 backdrop-blur-sm data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
            className="w-[92vw] max-w-3xl border border-white/20 bg-background/95 p-0 shadow-2xl"
          >
            <DialogHeader className="border-b border-border/70 px-5 py-4">
              <DialogTitle>Avaliação completa</DialogTitle>
              <DialogDescription>
                {textModalReview.name}
                {textModalReview.publishedLabel ? ` • ${textModalReview.publishedLabel}` : ""}
              </DialogDescription>
            </DialogHeader>

            <div className="max-h-[70vh] overflow-y-auto px-5 py-4">
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < textModalReview.rating ? "fill-star text-star" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="whitespace-pre-line font-body text-sm leading-relaxed text-white/95">
                {textModalReview.text}
              </p>
            </div>

            {textModalReview.reviewUrl && (
              <div className="flex items-center justify-end border-t border-border/70 px-5 py-3">
                <a
                  href={textModalReview.reviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Ver fonte no Google
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}

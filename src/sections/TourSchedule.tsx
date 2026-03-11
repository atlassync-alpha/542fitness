import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Ticket, ExternalLink, Star, Phone } from 'lucide-react';
import { tourScheduleConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const TourSchedule = () => {
  // Null check: if config is empty, do not render
  if (tourScheduleConfig.tourDates.length === 0 && !tourScheduleConfig.sectionTitle) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeVenue, setActiveVenue] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => setIsVisible(true),
    });

    scrollTriggerRef.current = st;

    return () => {
      st.kill();
    };
  }, []);

  useEffect(() => {
    if (!isVisible || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.tour-item') || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isVisible]);

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'on-sale':
        return { text: tourScheduleConfig.statusLabels.onSale, color: 'text-emerald-700 bg-emerald-100', dot: 'bg-emerald-500' };
      case 'sold-out':
        return { text: tourScheduleConfig.statusLabels.soldOut, color: 'text-rose-700 bg-rose-100', dot: 'bg-rose-500' };
      case 'coming-soon':
        return { text: tourScheduleConfig.statusLabels.comingSoon, color: 'text-amber-700 bg-amber-100', dot: 'bg-amber-500' };
      default:
        return { text: tourScheduleConfig.statusLabels.default, color: 'text-gray-700 bg-gray-100', dot: 'bg-gray-500' };
    }
  };

  const TOUR_DATES = tourScheduleConfig.tourDates;

  return (
    <section
      id="locations"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#9DC4FF] py-12 sm:py-16 md:py-20 overflow-hidden"
    >
      {/* Rotating vinyl disc - Hidden on mobile */}
      {tourScheduleConfig.vinylImage && (
        <div className="hidden md:block absolute top-16 lg:top-20 right-8 lg:right-20 w-40 lg:w-64 xl:w-80 z-10 opacity-60 lg:opacity-80">
          <img
            src={tourScheduleConfig.vinylImage}
            alt="Logo"
            className="w-full h-full animate-spin-slow"
          />
        </div>
      )}

      {/* Content container */}
      <div ref={contentRef} className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Section header */}
        <div className="mb-8 sm:mb-12 md:mb-16">
          <p className="font-mono-custom text-[10px] sm:text-xs text-[#1F1F1F]/60 uppercase tracking-wider mb-2">
            {tourScheduleConfig.sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#1F1F1F]">
            {tourScheduleConfig.sectionTitle}
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Left: Venue preview - Hidden on mobile/tablet */}
          {TOUR_DATES.length > 0 && (
            <div className="hidden lg:flex lg:items-center">
              <div className="sticky top-24 xl:top-32 w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#1F1F1F]/10 shadow-xl">
                <img
                  src={TOUR_DATES[activeVenue]?.image}
                  alt={TOUR_DATES[activeVenue]?.venue}
                  className="w-full h-full object-cover transition-opacity duration-500"
                  loading="lazy"
                />

                {/* Venue info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-[#1F1F1F] to-transparent">
                  <p className="font-display text-xl sm:text-2xl text-white">
                    {TOUR_DATES[activeVenue]?.venue}
                  </p>
                  <p className="font-mono-custom text-xs sm:text-sm text-white/70">
                    {TOUR_DATES[activeVenue]?.city}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Right: Tour list */}
          <div className="space-y-3 sm:space-y-4">
            {TOUR_DATES.map((tour, index) => {
              const status = getStatusLabel(tour.status);

              return (
                <div
                  key={tour.id}
                  className="tour-item group relative p-4 sm:p-5 md:p-6 rounded-xl bg-white/50 backdrop-blur-sm border border-[#1F1F1F]/10 hover:bg-white/80 transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setActiveVenue(index)}
                  onTouchStart={() => setActiveVenue(index)}
                >
                  {/* Mobile: Show image thumbnail */}
                  <div className="lg:hidden mb-4 rounded-lg overflow-hidden h-32 sm:h-40">
                    <img
                      src={tour.image}
                      alt={tour.venue}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                    {/* Date */}
                    <div className="flex-shrink-0 w-20 sm:w-24 md:w-28">
                      <p className="font-mono-custom text-xl sm:text-2xl font-bold text-[#1F1F1F]">
                        {tour.date.split('.').slice(1).join('.')}
                      </p>
                      <p className="font-mono-custom text-[10px] sm:text-xs text-[#1F1F1F]/50">
                        {tour.date.split('.')[0]}
                      </p>
                    </div>

                    {/* Venue info */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1F1F1F]/50" />
                        <span className="font-display text-base sm:text-lg text-[#1F1F1F]">
                          {tour.city}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#1F1F1F]/60 ml-5 sm:ml-6">
                        {tour.venue}
                      </p>
                    </div>

                    {/* Time - Hidden on small mobile */}
                    <div className="hidden sm:flex items-center gap-2 text-[#1F1F1F]/60">
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span className="font-mono-custom text-xs sm:text-sm">{tour.time}</span>
                    </div>

                    {/* Status badge */}
                    <div className="flex-shrink-0">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${status.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                        {status.text}
                      </span>
                    </div>

                    {/* Action button */}
                    <div className="flex-shrink-0">
                      {tour.status === 'on-sale' ? (
                        <button className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#1F1F1F] text-white rounded-full text-xs sm:text-sm font-medium hover:bg-[#1F1F1F]/80 transition-colors">
                          <Ticket className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">{tourScheduleConfig.buyButtonText}</span>
                          <span className="sm:hidden">JOIN</span>
                        </button>
                      ) : (
                        <button className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border border-[#1F1F1F]/20 text-[#1F1F1F]/60 rounded-full text-xs sm:text-sm hover:border-[#1F1F1F]/40 transition-colors">
                          <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">{tourScheduleConfig.detailsButtonText}</span>
                          <span className="sm:hidden">INFO</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Hover indicator */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-[#1F1F1F] rounded-full group-hover:h-8 sm:group-hover:h-12 transition-all duration-300" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 md:mt-20 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 fill-amber-500" />
            <p className="font-mono-custom text-xs sm:text-sm text-[#1F1F1F]/60">
              {tourScheduleConfig.bottomNote}
            </p>
          </div>
          <button className="px-6 sm:px-8 py-3 sm:py-4 bg-[#1F1F1F] text-white font-display text-sm uppercase tracking-wider rounded-full hover:bg-[#1F1F1F]/80 transition-colors flex items-center gap-2 mx-auto">
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
            {tourScheduleConfig.bottomCtaText}
          </button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1F1F1F]/20 to-transparent" />
    </section>
  );
};

export default TourSchedule;

import { MapPin, Navigation, Sparkles, Building2, CheckCircle2 } from "lucide-react";

export default function LocationMapSection() {
  const mapEmbedUrl =
    "https://www.google.com/maps?q=24.8379285,67.068797&hl=en&z=15&output=embed";

  return (
    <section className="shopmate-section-locmap">
      <div className="container position-relative">
        {/* Section Header */}
        <div className="text-center mb-5">
          <span className="shopmate-eyebrow-locmap">
            <Sparkles size={14} /> VISIT OUR FULFILLMENT HUB
          </span>
          <h2 className="shopmate-heading-locmap">Locate us in Karachi</h2>
          <p className="shopmate-subtitle-locmap">
            Our central headquarters and primary logistics hub are strategically located in the heart of Karachi for nationwide distribution.
          </p>
        </div>

        {/* Map Showcase Box */}
        <div className="shopmate-map-wrapper-locmap">
          {/* Embedded Google Map */}
          <iframe
            title="Al Raheem Fashion Karachi Head Office Location"
            src={mapEmbedUrl}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="shopmate-iframe-locmap"
          />

          {/* Floating Dark Glassmorphism Overlay Card */}
          <div className="shopmate-overlay-card-locmap">
            <div className="shopmate-card-head-locmap">
              <span className="shopmate-status-badge-locmap">
                <CheckCircle2 size={13} /> Open for Appointments
              </span>
              <Building2 size={20} className="shopmate-icon-locmap" />
            </div>

            <h3 className="shopmate-card-title-locmap"> Al Raheem Fashion  Head Office</h3>

            <div className="shopmate-card-detail-locmap">
              <MapPin size={18} className="shopmate-pin-icon-locmap" />
              <p>Shop # FS4, 1st Floor, China Gold Park Mall, Defence Phase 1, Karachi, Pakistan</p>
            </div>

            <a
              href="https://www.google.com/maps/place/China+Gold+Park+Mall+%26+Residency/@24.8379285,66.9992322,13z/data=!4m7!3m6!1s0x3eb33c3e6acf6153:0xf9d4bbf31a02eb52!8m2!3d24.8379285!4d67.068797!15sCk9TaG9wICMgRlM0LCAxc3QgRmxvb3IsIEdvbGQgTWFyayBDaGluYSBNYWxsLCBEZWZlbmNlIFBoYXNlIDEsIEthcmFjaGksIFBha2lzdGFuWkoiSHNob3AgZnM0IDFzdCBmbG9vciBnb2xkIG1hcmsgY2hpbmEgbWFsbCBkZWZlbmNlIHBoYXNlIDEga2FyYWNoaSBwYWtpc3RhbpIBD3RyYWluaW5nX2NlbnRlcpoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQya3dlV1ZVVG5wU2FrSlRWVVJDVUUxc1ZscE9NMFo2V25wa2Rsb3lZeEFC4AEA-gEECAAQMw!16s%2Fg%2F11g8dj0hl1!18m1!1e1?entry=tts&g_ep=EgoyMDI2MTEyMy4wIOC7DCoASAFQAw%3D%3D&skid=57f83364-8072-40e1-9126-8ce11aa8fa18"
              target="_blank"
              rel="noreferrer"
              className="shopmate-direction-btn-locmap"
            >
              <span>Get Directions</span>
              <Navigation size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
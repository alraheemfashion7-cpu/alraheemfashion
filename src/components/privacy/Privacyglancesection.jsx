import { HIGHLIGHTS } from "../ui/Privacydata";

export default function PrivacyGlanceSection() {
  return (
    <section className="shopmate-section-glanceprivpg" aria-label="Privacy at a glance">
      <div className="container position-relative">
        <div className="row shopmate-row-glanceprivpg">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="col-lg-3 col-md-6 col-12">
                <div className="shopmate-card-glanceprivpg">
                  <span className="shopmate-icon-glanceprivpg">
                    <Icon size={22} />
                  </span>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
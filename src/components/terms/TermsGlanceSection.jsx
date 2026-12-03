import { HIGHLIGHTS } from "../../components/ui/termsData";

export default function TermsGlanceSection() {
  return (
    <section className="shopmate-section-glancetrmpg" aria-label="Terms at a glance">
      <div className="container position-relative">
        <div className="row shopmate-row-glancetrmpg">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="col-lg-3 col-md-6 col-12">
                <div className="shopmate-card-glancetrmpg">
                  <span className="shopmate-icon-glancetrmpg">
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
import SEO from "@/components/SEO";
import SchemaMarkup, { getBreadcrumbSchema } from "@/components/SchemaMarkup";
import { getMetaTags } from "@/lib/seoMeta";

export default function ScheduleaCall() {
  const metaTags = getMetaTags("scheduleACall");

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "https://smartsync.one/" },
    { name: "Schedule a Call", url: "https://smartsync.one/schedule-a-call" },
  ]);

  return (
    <>
      <SEO {...metaTags} />
      <SchemaMarkup schema={breadcrumbSchema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pb-10 py-10 md:py-0">
        <h1 className="text-3xl md:text-3xl font-bold mb-4 text-center mt-8">
          Schedule a Demo with <span className="text-primary"> SmartSync.One</span>
        </h1>
        <p className="text-center max-w-3xl mx-auto text-lg mt-4 ">
          Book a demo with SmartSync.One to explore how our platform connects
          practice management systems with GoHighLevel, HubSpot, and Salesforce,
          synchronizing patient records, appointments, treatments, and payments.
        </p>

        <iframe
          src="https://api.leadconnectorhq.com/widget/booking/Ff8QEqSOqwBCb7JckznJ"
          style={{
            width: "100%",
            height: "800px",
            border: "none",
          }}
          title="Book a Meeting"
          loading="lazy"
        />
      </div>
    </>
  );
}

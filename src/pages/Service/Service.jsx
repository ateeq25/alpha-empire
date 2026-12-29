import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import SEO from "../../components/ui/SEO/SEO";
import NotFound from "../NotFound/NotFound";
import services from "../../data/services";
import serviceSeo from "../../data/serviceSeo";
import ServiceHero from "./components/ServiceHero/ServiceHero";
import ServiceLayout from "./components/ServiceLayout/ServiceLayout";

import ServiceGallery from "./components/ServiceGallery/ServiceGallery";
import ServicePackages from "./components/ServicePackages/ServicePackages";
import ServiceProcess from "./components/ServiceProcess/ServiceProcess";
import ServiceEnquiry from "./components/ServiceEnquiry/ServiceEnquiry";
import ServiceCTA from "./components/ServiceCTA/ServiceCTA";

function Service() {
  const { serviceName } = useParams();
  const [selectedPackage, setSelectedPackage] = useState("");

  const service = services[serviceName];
  const seo = serviceSeo[serviceName];

  useEffect(() => {
    setSelectedPackage("");
  }, [serviceName]);

  if (!service) {
    return <NotFound />;
  }

  return (
    <>
      {seo && <SEO title={seo.title} description={seo.description} />}

      <main>
        <ServiceHero service={service} />

        <ServiceLayout>
          <ServiceGallery service={service} />

          <ServicePackages
            service={service}
            onSelectPackage={setSelectedPackage}
          />

          <ServiceProcess />

          <ServiceEnquiry
            service={service}
            selectedPackage={selectedPackage}
            onSelectPackage={setSelectedPackage}
          />
        </ServiceLayout>
        
        <ServiceCTA />
      </main>
    </>
  );
}

export default Service;

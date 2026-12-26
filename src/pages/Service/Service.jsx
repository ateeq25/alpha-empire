import { useParams } from "react-router-dom";
import SEO from "../../components/ui/SEO/SEO";
import serviceSeo from "../../data/serviceSeo";

function Service() {
  const { serviceName } = useParams();

  const seo = serviceSeo[serviceName];

  return (
    <>
      {seo && <SEO title={seo.title} description={seo.description} />}

      <h1>Service Page</h1>
    </>
  );
}

export default Service;
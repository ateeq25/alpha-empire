function BusinessSchema() {
  const businessData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Alpha Empire",
    description:
      "Professional photography services for weddings, portraits, graduations, fashion and events.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abuja",
      addressCountry: "NG",
    },
    areaServed: {
      "@type": "Country",
      name: "Nigeria",
    },
    knowsAbout: [
      "Wedding photography",
      "Portrait photography",
      "Graduation photography",
      "Fashion photography",
      "Event photography",
      "Family photography",
    ],
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(businessData)}
    </script>
  );
}

export default BusinessSchema;
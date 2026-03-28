export enum LocationE {
  EconoLodge = "Econo Lodge",
  AdventurePlus = "Adventure Plus",
  TheDesertRat = "The Desert Rat",
  LFT = "Left Fork Trailhead",
  WCT = "Wildcat Canyon Trailhead",
  RiverRock = "River Rock Roasting Company",
  Walmart = "Walmart",
  DavisFood = "Davis Food And Drug",
  Maverick = "Maverik",
}

const locations: Record<LocationE, { google: string; apple: string }> = {
  [LocationE.EconoLodge]: {
    google: "https://maps.app.goo.gl/mecE5jH3NCqUWSme6",
    apple: "https://maps.apple/p/PxHCExujjx~Isn",
  },
  [LocationE.AdventurePlus]: {
    google: "https://maps.app.goo.gl/59eD8fXa1jrx3bzp6",
    apple: "https://maps.apple/p/pGQSVwwq8ufwxK",
  },
  [LocationE.TheDesertRat]: {
    google: "https://maps.app.goo.gl/tKPyYUf46UEazz4JA",
    apple: "https://maps.apple/p/-UH9D0iXz.aVmG",
  },
  [LocationE.LFT]: {
    google: "https://maps.app.goo.gl/n6eZEmqj8EfMuiFW6",
    apple: "https://maps.apple/p/.v9FoBRDeeECRY",
  },
  [LocationE.WCT]: {
    google: "https://maps.app.goo.gl/AQcDRftyav1MQsdq6",
    apple: "https://maps.apple/p/pW6DyhP67jFntz",
  },
  [LocationE.RiverRock]: {
    google: "https://maps.app.goo.gl/VnNyEyGGJm3ZSL5f8",
    apple: "https://maps.apple/p/gk0rUHgVJxMqrt",
  },
  [LocationE.Walmart]: {
    google: "https://maps.app.goo.gl/DPDKRGEWQmbKGR8H7",
    apple: "https://maps.apple/p/py0dKjEV~yNbUQ",
  },
  [LocationE.DavisFood]: {
    google: "https://maps.app.goo.gl/fCPsw9naww1QD37v8",
    apple: "https://maps.apple/p/U_tNGkJ7dE1.Wc",
  },
  [LocationE.Maverick]: {
    google: "https://maps.app.goo.gl/LAxoXCxyyXkXJcJL6",
    apple: "https://maps.apple/p/8cghnhgD_SgFYp",
  },
};

const Maps = ({ location }: { location: LocationE }) => {
  const l = locations[location];
  return (
    <span className="inline-block my-1.5">
      <a href={l.apple}>
        <img
          src="/AppleMaps_logo.svg"
          className="filter brightness-75 inline ml-4"
          alt={`${location} Apple Maps`}
          width="20"
          height="20"
        />
      </a>
      <a href={l.google}>
        <img
          src="/Google_Maps_ico.svg"
          className="filter brightness-75 inline ml-4"
          alt={`Google Maps`}
          width="20"
          height="20"
        />
      </a>
    </span>
  );
};

export default Maps;

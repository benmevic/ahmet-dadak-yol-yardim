// One location for the whole of İzmir (owner's decision, 2026-12-02): the
// business is not split into district branches. Change it here only.
export interface MapLocation {
  district: 'Bornova';
  lat: number;
  lng: number;
  mapUrl: string;
}

export interface Business {
  name: 'Ahmet Dadak Yol Yardım';
  phoneDisplay: string;
  phoneE164: '+905401230335';
  instagramHandle: 'dadakyolyardim';
  instagramUrl: string;
  location: MapLocation;
  hours: '7/24';
}

export const business: Business = {
  name: 'Ahmet Dadak Yol Yardım',
  phoneDisplay: '0540 123 0335',
  phoneE164: '+905401230335',
  instagramHandle: 'dadakyolyardim',
  instagramUrl: 'https://www.instagram.com/dadakyolyardim/',
  location: {
    district: 'Bornova',
    lat: 38.45918655395508,
    lng: 27.240657806396484,
    mapUrl: 'https://www.google.com/maps?q=38.45918655395508,27.240657806396484&z=17&hl=tr',
  },
  hours: '7/24',
};

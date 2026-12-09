// Local demo data — replaces the dead backend API
// (https://js2-ecommerce-api.vercel.app, now returns 504).
// All data lives in this module + localStorage, so the app
// works fully offline as a demo. Product shape matches what
// the original API returned and what the components expect:
// { _id, name, price, description, category, images[], createdAt, updatedAt }
import imgA from '../images/270x295.svg';
import imgB from '../images/369x310.svg';
import imgC from '../images/370x295.svg';
import imgD from '../images/469x356.svg';
import imgE from '../images/501x430.svg';
import imgF from '../images/625x647.svg';
import imgG from '../images/200x122.svg';
import imgH from '../images/120x113.svg';

export const products = [
  {
    _id: 'p01',
    name: 'NordPhone X5',
    price: 7999,
    description:
      'En snabb och smidig smartphone med 6,5" OLED-skärm, 128 GB lagring och kamera med nattläge. Perfekt för foto, streaming och vardag.',
    category: 'mobiltelefoner',
    images: [imgA],
    createdAt: '2025-01-15T10:00:00.000Z',
    updatedAt: '2025-06-02T10:00:00.000Z',
  },
  {
    _id: 'p02',
    name: 'NordPhone Lite 4',
    price: 3999,
    description:
      'Prisvärd smartphone med lång batteritid, 6,1" skärm och 64 GB lagring. Allt du behöver, inget du inte behöver.',
    category: 'mobiltelefoner',
    images: [imgB],
    createdAt: '2025-02-10T10:00:00.000Z',
    updatedAt: '2025-05-20T10:00:00.000Z',
  },
  {
    _id: 'p03',
    name: 'NordPhone Pro Max',
    price: 12999,
    description:
      'Flaggskeppstelefon med 6,9" skärm, 256 GB lagring, 5G och proffskamera med 3x optisk zoom. För dig som vill ha det bästa.',
    category: 'mobiltelefoner',
    images: [imgC],
    createdAt: '2025-03-01T10:00:00.000Z',
    updatedAt: '2025-06-10T10:00:00.000Z',
  },
  {
    _id: 'p04',
    name: 'NordPhone Mini 3',
    price: 2999,
    description:
      'Kompakt smartphone som får plats i fickan. 5,4" skärm, 64 GB lagring och batteri som håller hela dagen.',
    category: 'mobiltelefoner',
    images: [imgD],
    createdAt: '2025-01-28T10:00:00.000Z',
    updatedAt: '2025-04-15T10:00:00.000Z',
  },
  {
    _id: 'p05',
    name: 'VisionTV 55" 4K',
    price: 8999,
    description:
      '55" 4K QLED-TV med HDR, smart-TV och inbyggd Chromecast. Filmkvällen blir aldrig densamma igen.',
    category: 'tv',
    images: [imgE],
    createdAt: '2025-02-05T10:00:00.000Z',
    updatedAt: '2025-05-30T10:00:00.000Z',
  },
  {
    _id: 'p06',
    name: 'VisionTV 65" OLED',
    price: 15999,
    description:
      '65" OLED-TV med perfekta svärtor, 120 Hz och Dolby Vision. För den som tar bildkvalitet på allvar.',
    category: 'tv',
    images: [imgF],
    createdAt: '2025-03-12T10:00:00.000Z',
    updatedAt: '2025-06-05T10:00:00.000Z',
  },
  {
    _id: 'p07',
    name: 'VisionTV 43" Smart',
    price: 4999,
    description:
      '43" Full HD smart-TV med alla streamingappar inbyggda. Perfekt för sovrummet eller sommarstugan.',
    category: 'tv',
    images: [imgG],
    createdAt: '2025-01-20T10:00:00.000Z',
    updatedAt: '2025-04-28T10:00:00.000Z',
  },
  {
    _id: 'p08',
    name: 'VisionTV 75" Cinema',
    price: 21999,
    description:
      '75" 4K-TV med biokänsla hemma: stor skärm, kraftfullt ljud och 144 Hz för sport och spel.',
    category: 'tv',
    images: [imgH],
    createdAt: '2025-04-01T10:00:00.000Z',
    updatedAt: '2025-06-12T10:00:00.000Z',
  },
  {
    _id: 'p09',
    name: 'CleanBot Robotdammsugare',
    price: 5499,
    description:
      'Robotdammsugare med laser-kartläggning, appstyrning och automatisk tömning. Den städar medan du gör annat.',
    category: 'dammsugare',
    images: [imgA, imgB],
    createdAt: '2025-02-18T10:00:00.000Z',
    updatedAt: '2025-05-25T10:00:00.000Z',
  },
  {
    _id: 'p10',
    name: 'CleanMax Skaftdammsugare',
    price: 3499,
    description:
      'Trådlös skaftdammsugare med upp till 60 minuters batteritid och LED-belysning som hittar dammet under soffan.',
    category: 'dammsugare',
    images: [imgC],
    createdAt: '2025-03-08T10:00:00.000Z',
    updatedAt: '2025-06-01T10:00:00.000Z',
  },
  {
    _id: 'p11',
    name: 'CleanPro Påsdammsugare',
    price: 1999,
    description:
      'Kraftfull påsdammsugare med HEPA-filter, tyst motor och munstycken för både golv och möbler.',
    category: 'dammsugare',
    images: [imgD],
    createdAt: '2025-01-30T10:00:00.000Z',
    updatedAt: '2025-05-10T10:00:00.000Z',
  },
  {
    _id: 'p12',
    name: 'CleanMini Handdammsugare',
    price: 899,
    description:
      'Liten handdammsugare för snabba spill: smulor i bilen, damm på hyllan eller hundhår i soffan.',
    category: 'dammsugare',
    images: [imgE],
    createdAt: '2025-04-10T10:00:00.000Z',
    updatedAt: '2025-06-08T10:00:00.000Z',
  },
];

export function getProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p._id === id) || null;
}

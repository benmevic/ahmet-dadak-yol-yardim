import type { ImageMetadata } from 'astro';
import maserati from '../assets/jobs/maserati.jpg';
import dolmusYagmur from '../assets/jobs/dolmus-yagmur.jpg';
import partner from '../assets/jobs/partner.jpg';
import dolmusCadde from '../assets/jobs/dolmus-cadde.jpg';
import sedanSokak from '../assets/jobs/sedan-sokak.jpg';
import sedanApartman from '../assets/jobs/sedan-apartman.jpg';
import caddyViraj from '../assets/jobs/caddy-viraj.jpg';
import parkBornova from '../assets/jobs/park-bornova.jpg';
import kamyonetArka from '../assets/jobs/kamyonet-sanayi-arka.jpg';
import kamyonetOn from '../assets/jobs/kamyonet-sanayi-on.jpg';
import motosikletAksam from '../assets/jobs/motosiklet-aksam.jpg';
import dobloAkaryakit from '../assets/jobs/doblo-akaryakit.jpg';
import geceKopru from '../assets/jobs/gece-kopru.jpg';
import motosikletEgik from '../assets/jobs/motosiklet-egik.jpg';

export interface Job {
  id: string;
  image: ImageMetadata;
  vehicle: string;
  place: string;
  alt: string;
  /** CSS object-position for 4:3 crops of tall photos; centre when absent. */
  focus?: string;
}

export const jobs: Job[] = [
  {
    id: 'kamyonet-sanayi-arka',
    image: kamyonetArka,
    vehicle: 'Kapalı kasa kamyonet',
    place: 'Oto sanayi',
    alt: 'Kamyonet çekici: oto sanayide arızalı kapalı kasa kamyonet, Dadak Yol Yardım çekicisinin kasasında.',
  },
  {
    id: 'motosiklet-aksam',
    image: motosikletAksam,
    vehicle: 'Motosiklet',
    place: 'Akşam, site önü',
    alt: 'Motosiklet çekici: akşam saatinde motosiklet, Dadak Yol Yardım kasalı çekicisine bağlanmış.',
    focus: 'center 62%',
  },
  {
    id: 'doblo-akaryakit',
    image: dobloAkaryakit,
    vehicle: 'Fiat Doblo',
    place: 'Akaryakıt istasyonu, gece',
    alt: 'Gece çekici: akaryakıt istasyonunda Fiat Doblo, Dadak Yol Yardım çekicisinin kasasında.',
    focus: 'center 72%',
  },
  {
    id: 'kamyonet-sanayi-on',
    image: kamyonetOn,
    vehicle: 'Kamyonet',
    place: 'Oto sanayi',
    alt: 'Kamyonet çekiciye yüklenmiş; Dadak Yol Yardım çekicisi önden, oto sanayide.',
  },
  {
    id: 'gece-kopru',
    image: geceKopru,
    vehicle: 'Otomobil',
    place: 'Gece',
    alt: 'Gece, kasasında araçla Dadak Yol Yardım çekicisi; arkada ışıklı köprü.',
    focus: 'center 60%',
  },
  {
    id: 'motosiklet-egik',
    image: motosikletEgik,
    vehicle: 'Motosiklet',
    place: 'Akşam, cadde',
    alt: 'Kasasında motosiklet taşıyan Dadak Yol Yardım çekicisi, akşam ışıklarında.',
  },
  {
    id: 'maserati',
    image: maserati,
    vehicle: 'Maserati Ghibli',
    place: 'Otoyol, Çeşme yönü',
    alt: 'Otoyolda oto kurtarma: Maserati Ghibli, Dadak Yol Yardım çekicisinin kasasında.',
  },
  {
    id: 'dolmus-yagmur',
    image: dolmusYagmur,
    vehicle: 'Karşıyaka–Bornova dolmuşu',
    place: 'Yağmurlu bir akşam',
    alt: 'Yağmurlu akşamda Karşıyaka–Bornova dolmuşu çekiciye alınmış.',
  },
  {
    id: 'partner',
    image: partner,
    vehicle: 'Peugeot Partner',
    place: 'Köprü altı',
    alt: 'Köprü altında Peugeot Partner, çekicinin arkasında.',
  },
  {
    id: 'dolmus-cadde',
    image: dolmusCadde,
    vehicle: 'Dolmuş',
    place: 'Şehir merkezi',
    alt: 'Şehir merkezinde bir dolmuş çekiciyle taşınıyor.',
  },
  {
    id: 'sedan-sokak',
    image: sedanSokak,
    vehicle: 'Sedan',
    place: 'Mahalle arası, dar sokak',
    alt: 'Mahalle arasındaki dar sokakta gri bir sedan çekiciye alınmış.',
  },
  {
    id: 'sedan-apartman',
    image: sedanApartman,
    vehicle: 'Beyaz sedan',
    place: 'Apartman önü',
    alt: 'Apartman önünde beyaz bir sedan çekiciye alınmış.',
  },
  {
    id: 'caddy-viraj',
    image: caddyViraj,
    vehicle: 'Kırmızı hafif ticari',
    place: 'Virajlı yol',
    alt: 'Virajlı yolda kırmızı hafif ticari araç çekicide.',
  },
  {
    id: 'park-bornova',
    image: parkBornova,
    vehicle: 'Peugeot 206',
    place: 'Park Bornova önü',
    alt: 'Gün batımında Park Bornova önü: siyah Peugeot 206, Dadak Yol Yardım çekicisinin kasasına bağlanmış.',
  },
];

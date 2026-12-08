export interface CeremonyEvent {
  id: string;
  name: string;
  dayLabel: string;
  timeLabel: string;
  venue: string;
  dressCode: string;
  swatchColors: [string, string];
  gradient: string;
  accentText: string;
  badgeIcon: 'haldi' | 'reception' | 'muhurtham';
  description: string;
}

export interface StoryMoment {
  id: string;
  caption: string;
  subtitle: string;
  image: string;
  objectPosition?: string;
}

export const weddingData = {
  blessing: '|| SRI LAKSHMI VENKATESHWARA SWAMY PRASANNA ||',
  hosts: {
    names: 'Smt. Yalapala Lakshmidevi & Sri Yalapala Jayaram',
    addressLines: [
      'No. 3/81, F-4, Vivekananda School Road, Mayabazaar,',
      'N.G. Palli, Madanapalle, Annamayya Dist.',
    ],
    solicitation:
      'Solicit your gracious presence with family & friends on the auspicious occasion of the wedding of my younger brother’s daughter',
  },
  bride: {
    honorific: 'Chi. La. Sou.',
    name: 'Namratha',
    petName: '(Anitha)',
    qualification: 'B.E.,',
    parents: 'D/o. Smt. Yalapala Kamala & Sri Yalapala Viswanath',
  },
  groom: {
    honorific: 'Chi.',
    name: 'J. Prudhvi Raj',
    qualification: 'B.E., MBA',
    parents: 'S/o. Smt. Jollu Aruna & Sri Jollu Sreedhar Pavan Kumar',
    address:
      'No. 757, R.K. Township, Yarandahalli, Anekal Taluk, Bengaluru - 560 105.',
  },
  weddingDate: {
    isoTarget: '2026-12-23T09:30:00+05:30',
    isoEnd: '2026-12-23T13:00:00+05:30',
    dayName: 'WEDNESDAY',
    dayNumber: '23',
    monthYear: 'December 2026',
    fullDisplay: 'Wednesday, 23rd December 2026',
    muhurthamNote: 'Sumuhurtham • Morning Auspicious Hours',
  },
  venue: {
    name: 'Sri Chowdeshwari Devi Kalyana Mandapam',
    shortArea: 'Ring Road Circle, N.G. Palli',
    city: 'Madanapalle, Andhra Pradesh',
    fullAddress:
      'Sri Chowdeshwari Devi Kalyana Mandapam, Ring Road Circle, N.G. Palli, Madanapalle, Annamayya Dist., Andhra Pradesh',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sri+Chowdeshwari+Devi+Kalyana+Mandapam+Ring+Road+Circle+NG+Palli+Madanapalle',
  },
  awaitingPresence: {
    parents: 'Smt. Yalapala Kamala & Sri Yalapala Viswanath',
    brothers: 'Chi. Ravi Kumar, Chi. Sekhar, Chi. Nandish Narayana',
  },
  compliments: [
    'Smt. Bommisetty Nagarathnamma & Sri Bommisetty Venkataiah & Sons',
    'Smt. Bommisetty Narayanamma & Sri Bommisetty Chandra Shekar and Sons',
    'Smt. Sibbala Shivaparvathi & Sri Sibbala Venugopal and Brothers',
    'Relatives & Friends',
  ],
  festivities: [
    {
      id: 'haldi',
      name: 'Haldi Ceremony',
      dayLabel: 'MON, 21 DEC',
      timeLabel: 'Auspicious Morning',
      venue: 'N.G. Palli, Madanapalle',
      dressCode: 'Marigold Yellow & Ivory',
      swatchColors: ['#F4B41A', '#FFF6D6'],
      gradient: 'from-[#FFF4CC] via-[#FDE69C] to-[#F7CE68]',
      accentText: 'text-[#704A04]',
      badgeIcon: 'haldi',
      description:
        'A vibrant celebration of sacred turmeric blessings, joyful rituals, and warm family togetherness.',
    },
    {
      id: 'reception',
      name: 'Reception Night',
      dayLabel: 'TUE, 22 DEC',
      timeLabel: '7:00 PM Onwards',
      venue: 'Sri Chowdeshwari Devi Kalyana Mandapam',
      dressCode: 'Blush Rose, Lilac & Gold',
      swatchColors: ['#9D4E6E', '#E3C3D4'],
      gradient: 'from-[#F6E2EB] via-[#E8C5D6] to-[#D4A0B9]',
      accentText: 'text-[#5A1E38]',
      badgeIcon: 'reception',
      description:
        'An evening of warm welcomes, festive dinner, and joyful celebrations starting at 7:00 PM.',
    },
    {
      id: 'muhurtham',
      name: 'Wedding Muhurtham',
      dayLabel: 'WED, 23 DEC',
      timeLabel: 'Auspicious Muhurtham',
      venue: 'Sri Chowdeshwari Devi Kalyana Mandapam',
      dressCode: 'Festive Crimson, Gold & Kanjeevaram',
      swatchColors: ['#7B1F2E', '#D4AF37'],
      gradient: 'from-[#8A2434] via-[#6B1826] to-[#4A0F19]',
      accentText: 'text-[#FCEFCF]',
      badgeIcon: 'muhurtham',
      description:
        'Jeelakarra Bellam, Mangalsutra Dharana, and Talambralu — the sacred union of Namratha & Prudhvi Raj.',
    },
  ] as CeremonyEvent[],
  storyMoments: [
    {
      id: 'moment-1',
      caption: 'Sacred Serenity',
      subtitle: 'Rooted in tradition, blessed with grace',
      image: '/images/story-1.jpg',
      objectPosition: 'center 58%',
    },
    {
      id: 'moment-2',
      caption: 'Forever Hand in Hand',
      subtitle: 'Two hearts walking one path',
      image: '/images/story-2.jpg',
      objectPosition: 'center center',
    },
    {
      id: 'moment-3',
      caption: 'Joyful Steps Together',
      subtitle: 'Every mile brighter side by side',
      image: '/images/story-3.jpg',
      objectPosition: 'center 25%',
    },
    {
      id: 'moment-4',
      caption: 'Auspicious Horizon',
      subtitle: 'December 23, 2026 • Save the Date',
      image: '/images/story-4.jpg',
      objectPosition: 'center 45%',
    },
  ] as StoryMoment[],
};

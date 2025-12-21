export interface Hotel {
  name: string;
  coords: [number, number];
  description: string;
  image: string;
  url: string;
}

export const hotels: Hotel[] = [
  {
    name: 'Zenit Coruña',
    coords: [43.368956675351725, -8.406478332331012],
    description: 'Hotel moderno en A Coruña, cerca del paseo marítimo.',
    image: 'https://coruna.zenithoteles.com/img/theme/coruna/hotel/xlarge/Zonas-comunes-(7).jpg',
    url: 'https://coruna.zenithoteles.com/es/',
  },
  {
    name: 'NH Finisterre',
    coords: [43.36904448664883, -8.392779828399572],
    description: 'Hotel moderno en A Coruña, cerca del paseo marítimo.',
    image:
      'https://img.nh-hotels.net/nLRyR/vJYld3/original/NH_Collection_Finisterre_Facade_Day_Trees.jpg',
    url: 'https://www.nh-collection.com/es/hotel/nh-collection-a-coruna-finisterre',
  },
  {
    name: 'DoubleTree by Hilton',
    coords: [43.37426889507452, -8.400514676287342],
    description: 'Hotel moderno en A Coruña, cerca del paseo marítimo.',
    image:
      'https://www.hilton.com/im/en/LCGACDI/15488690/maria-gimenez-y-alberto-ruiz-11.jpg?impolicy=crop&cw=5000&ch=2799&gravity=NorthWest&xposition=0&yposition=266&rw=768&rh=430',
    url: 'https://www.hilton.com/en/hotels/lcgacdi-doubletree-a-coruna/',
  },
  {
    name: 'Meliá María Pita',
    coords: [43.375666914921105, -8.402701583922187],
    description: 'Hotel moderno en A Coruña, cerca del paseo marítimo.',
    image:
      'https://dam.melia.com/melia/accounts/f8/4000018/projects/127/assets/9a/39299/0c3260d5b227aed583fa34fe3e46d2aa-1600783839.jpg',
    url: 'https://www.melia.com/es/hoteles/espana/a-coruna/melia-maria-pita',
  },
  {
    name: 'Eurostars Atlántico',
    coords: [43.36841112613207, -8.400984537949196],
    description: 'Hotel moderno en A Coruña, cerca del paseo marítimo.',
    image: 'https://media.booking-channel.com/api/hotels/1076/images/85.jpeg',
    url: 'https://www.eurostarshotels.com/eurostars-atlantico.html',
  },
  {
    name: 'Eurostars Blue Coruña',
    coords: [43.366539134129646, -8.405501423394373],
    description: 'Hotel moderno en A Coruña, cerca del paseo marítimo.',
    image: 'https://media.booking-channel.com/api/hotels/1325/images/34.jpeg',
    url: 'https://www.eurostarshotels.com/eurostars-blue-coruna.html',
  },
];

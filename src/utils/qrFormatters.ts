export type QRDataType = 'url' | 'text' | 'tel' | 'sms' | 'email' | 'vcard' | 'wifi';

export interface VCardData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  company: string;
  title: string;
  website: string;
}

export interface WifiData {
  ssid: string;
  password?: string;
  encryption: 'WEP' | 'WPA' | 'nopass';
  hidden?: boolean;
}

export const formatQRData = (type: QRDataType, data: any): string => {
  switch (type) {
    case 'url':
    case 'text':
      return data.text || '';
      
    case 'tel':
      return `tel:${data.phone || ''}`;
      
    case 'sms':
      return `smsto:${data.phone || ''}:${data.message || ''}`;
      
    case 'email': {
      const { email = '', subject = '', body = '' } = data;
      return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
      
    case 'vcard': {
      const vCard = data as VCardData;
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${vCard.lastName || ''};${vCard.firstName || ''};;;`,
        `FN:${vCard.firstName || ''} ${vCard.lastName || ''}`,
        `TEL;TYPE=CELL:${vCard.phone || ''}`,
        `EMAIL:${vCard.email || ''}`,
        `ORG:${vCard.company || ''}`,
        `TITLE:${vCard.title || ''}`,
        `URL:${vCard.website || ''}`,
        'END:VCARD'
      ].filter(line => !line.endsWith(':')).join('\n');
    }
      
    case 'wifi': {
      const wifi = data as WifiData;
      const type = wifi.encryption === 'nopass' ? 'nopass' : wifi.encryption;
      return `WIFI:T:${type};S:${wifi.ssid || ''};P:${wifi.password || ''};H:${wifi.hidden || false};;`;
    }
      
    default:
      return '';
  }
};

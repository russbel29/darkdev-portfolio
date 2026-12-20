// Single source of truth for business data shared by every page.
const whatsapp = '523329229104';
const whatsappMsg = encodeURIComponent('Hola Dark, quiero una landing page');

export const SITE = {
  url: 'https://darkdev-portfolio.vercel.app',
  brand: 'DarkDev',
  name: 'Russbel Celis Celestino',
  alias: 'Dark',
  city: 'Guadalajara',
  region: 'Jalisco',
  country: 'México',
  countryCode: 'MX',
  email: 'russbel.celis12@gmail.com',
  // Web3Forms access keys are public by design: they only allow sending to the owner's inbox.
  web3formsKey: 'b0463509-a8c8-4359-8d89-82238f34edf4',
  whatsapp,
  whatsappDisplay: '+52 33 2922 9104',
  waLink: `https://wa.me/${whatsapp}?text=${whatsappMsg}`,
  github: 'https://github.com/russbel29',
  linkedin: 'https://www.linkedin.com/in/russbel-celis-celestino-4285b52ba/',
  year: String(new Date().getFullYear()),
  legalUpdated: '19 de diciembre de 2026',
};

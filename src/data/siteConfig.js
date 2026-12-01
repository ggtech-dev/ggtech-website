// Single source of truth for company contact details used across the site.
const siteConfig = {
  name: 'GGTech Software Solutions',
  shortName: 'GGTech',
  phone: '+91 95424 77617',
  phoneHref: 'tel:+919542477617',
  // Opens WhatsApp (app on phones, WhatsApp Web/Desktop on computers) in a chat with our number.
  whatsappHref: 'https://wa.me/919542477617',
  // Same chat, with a greeting already typed so the visitor only has to press send.
  whatsappChatHref:
    'https://wa.me/919542477617?text=' +
    encodeURIComponent('Hello GGTech, I would like to know more about your services.'),
  email: 'hr@ggtech.info',
  office: 'Karimnagar, Telangana',
};

export default siteConfig;

type CompanyConfig = { name: string; email: string; phone: string; whatsapp: string; linkedin: string; github: string; websiteUrl: string; logoLight: string; logoDark: string; logoIcon: string }

export const company: CompanyConfig = {
  name: 'Web D3 Tech',
  email: '',
  phone: '',
  whatsapp: '',
  linkedin: '',
  github: '',
  websiteUrl: import.meta.env.VITE_SITE_URL?.trim() || '',
  logoLight: '',
  logoDark: '',
  logoIcon: '',
}

export const enquiryEndpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim() || ''

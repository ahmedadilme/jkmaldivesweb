export interface Product {
  id: string;
  name: string;
  category: 'nuts' | 'confectionery' | 'beverages' | 'tea';
  description?: string;
  variants?: string[];
  image: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

export type PageRoute =
  | 'home'
  | 'modules'
  | 'customization'
  | 'about'
  | 'why-offcera'
  | 'testimonials'
  | 'faq'
  | 'contact'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'cookie-policy'
  | 'refund-enquiry-policy';

export interface FeatureCategory {
  title: string;
  iconName: string;
  items: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface MetricBenefit {
  metric: string;
  label: string;
  description: string;
}

export interface ModuleItem {
  id: string;
  slug: string;
  name: string;
  shortTagline: string;
  description: string;
  badge: string;
  iconName: string;
  capabilities: string[];
  keyOutcome: string;
  mockupType: 'crm' | 'hrms' | 'erp' | 'finance' | 'support' | 'workspace';
  problemSolved: string;
  targetAudience: string;
  featureCategories: FeatureCategory[];
  processSteps: ProcessStep[];
  benefits: MetricBenefit[];
  relatedModuleIds: string[];
}

export interface StatItem {
  number: string;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
  highlight: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'modules' | 'pricing' | 'customization' | 'security' | 'support';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  industry: string;
  modulesUsed: string[];
  challenge: string;
  solution: string;
  outcome: string;
}

export interface IndustryUseCase {
  id: string;
  industry: string;
  iconName: string;
  title: string;
  description: string;
  keyWorkflows: string[];
}

export interface CompanyValue {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface EnquiryFormData {
  fullName: string;
  workEmail: string;
  phone: string;
  companyName: string;
  companySize: string;
  selectedVersion: 'standard' | 'customized' | 'undecided';
  selectedModules: string[];
  message: string;
}

import { defineCollection, z } from 'astro:content';

// Define content collections for technical writers to update website content

const heroCollection = defineCollection({
  type: 'data',
  schema: z.object({
    companyName: z.string(),
    label: z.string(),
    mainHeadline: z.string(),
    animatedWords: z.array(z.string()),
    description: z.string(),
    ctaButtonText: z.string(),
    ctaButtonLink: z.string(),
    trustStatement: z.string(),
  }),
});

const headerCollection = defineCollection({
  type: 'data',
  schema: z.object({
    logo: z.object({
      src: z.string(),
      alt: z.string(),
    }),
    navigation: z.array(z.object({
      text: z.string(),
      url: z.string(),
    })),
    ctaButton: z.object({
      text: z.string(),
      url: z.string(),
    }),
  }),
});

const servicesCollection = defineCollection({
  type: 'data',
  schema: z.object({
    sectionTitle: z.string(),
    sectionSubtitle: z.string(),
    services: z.array(z.object({
      title: z.string(),
      description: z.string(),
      features: z.array(z.string()),
      icon: z.string().optional(),
    })),
  }),
});

const aboutCollection = defineCollection({
  type: 'data',
  schema: z.object({
    sectionTitle: z.string(),
    mainContent: z.array(z.string()),
    stats: z.array(z.object({
      number: z.string(),
      label: z.string(),
      description: z.string(),
    })).optional(),
  }),
});

const contactCollection = defineCollection({
  type: 'data',
  schema: z.object({
    sectionTitle: z.string(),
    sectionSubtitle: z.string(),
    contactMethods: z.array(z.object({
      type: z.string(),
      label: z.string(),
      value: z.string(),
      url: z.string().optional(),
    })),
    formFields: z.array(z.object({
      name: z.string(),
      label: z.string(),
      type: z.string(),
      required: z.boolean(),
      placeholder: z.string().optional(),
    })),
    submitButtonText: z.string(),
  }),
});

const footerCollection = defineCollection({
  type: 'data',
  schema: z.object({
    companyInfo: z.object({
      name: z.string(),
      description: z.string(),
    }),
    sections: z.array(z.object({
      title: z.string(),
      links: z.array(z.object({
        text: z.string(),
        url: z.string(),
      })),
    })),
    socialMedia: z.array(z.object({
      platform: z.string(),
      url: z.string(),
      icon: z.string(),
    })).optional(),
    copyright: z.string(),
  }),
});

export const collections = {
  hero: heroCollection,
  header: headerCollection,
  services: servicesCollection,
  about: aboutCollection,
  contact: contactCollection,
  footer: footerCollection,
};
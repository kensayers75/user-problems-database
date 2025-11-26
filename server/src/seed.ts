import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const themes = [
  {
    name: 'Authentication & Login',
    description: 'Issues related to user authentication, login, and access control',
    color: '#3B82F6' // blue
  },
  {
    name: 'Performance & Speed',
    description: 'Problems with application speed, load times, and performance',
    color: '#EF4444' // red
  },
  {
    name: 'Onboarding & Setup',
    description: 'Challenges during initial setup and user onboarding',
    color: '#10B981' // green
  },
  {
    name: 'Pricing & Billing',
    description: 'Issues with pricing, billing, and payment processes',
    color: '#F59E0B' // amber
  },
  {
    name: 'Integration & APIs',
    description: 'Problems with integrations and API usage',
    color: '#8B5CF6' // purple
  },
  {
    name: 'User Interface & UX',
    description: 'UI/UX issues and usability problems',
    color: '#EC4899' // pink
  },
  {
    name: 'Data Management',
    description: 'Issues with data handling, storage, and management',
    color: '#06B6D4' // cyan
  },
  {
    name: 'Security & Privacy',
    description: 'Security concerns and privacy-related issues',
    color: '#DC2626' // red-600
  },
  {
    name: 'Support & Documentation',
    description: 'Problems with support resources and documentation',
    color: '#7C3AED' // violet
  },
  {
    name: 'Mobile Experience',
    description: 'Issues specific to mobile devices and responsive design',
    color: '#059669' // emerald
  }
];

async function main() {
  console.log('Starting seed...');

  for (const theme of themes) {
    await prisma.theme.upsert({
      where: { name: theme.name },
      update: {},
      create: theme
    });
  }

  console.log(`✅ Seeded ${themes.length} themes`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

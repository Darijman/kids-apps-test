import { AppDataSource } from '../../data.source';
import { seedIdeas } from './ideas';

export async function seed() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  console.log('🔗 Database connected');

  try {
    await seedIdeas(AppDataSource);
  } catch (err) {
    console.error('❌ Seeding failed', err);
  } finally {
    console.log('🌱 Seeding complete');
  }
}
seed();

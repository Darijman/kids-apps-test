import { DataSource } from 'typeorm';
import { Idea } from 'src/ideas/idea.entity';

const ideasToCreate = [
  { title: 'Coding Lessons for Kids', description: 'Interactive courses on Python, Scratch, and web development' },
  { title: 'Online Comic Library', description: 'Read kids’ and teen comics directly in the app' },
  { title: 'Memory Training Games', description: 'Mini-games to improve memory and focus' },
  { title: 'Music Studio', description: 'Create melodies and rhythms with simple virtual instruments' },
  { title: 'Virtual Zoo', description: '3D/AR animals you can feed, play with, and learn about' },
  { title: 'School Quiz Challenge', description: 'Fun quizzes on math, history, and other subjects' },
  { title: 'Achievement Tracker', description: 'Set personal goals and earn rewards for progress' },
  { title: 'Language Practice', description: 'Mini-games to learn and practice English words and phrases' },
  { title: 'Collaborative Drawing Board', description: 'Draw together with friends and share creations' },
  { title: 'Space Adventure Game', description: 'Explore planets, collect resources, and complete missions' },
  { title: 'Math Puzzle World', description: 'Solve puzzles and unlock levels while practicing math skills' },
  { title: 'Story Creator', description: 'Write stories with characters, images, and voice narration' },
  { title: 'Virtual Science Lab', description: 'Run safe experiments and learn basic physics and chemistry' },
  { title: 'Art Gallery Builder', description: 'Create digital art and showcase it in your own gallery' },
  { title: 'Eco Hero Challenge', description: 'Games teaching recycling, saving energy, and helping nature' },
  { title: 'Cooking Masterclass', description: 'Interactive recipes and cooking challenges for kids' },
  { title: 'History Adventure', description: 'Travel through time, meet historical figures, and solve quests' },
  { title: 'Brain Teasers Hub', description: 'Daily riddles, logic puzzles, and problem-solving tasks' },
  { title: 'Dance Academy', description: 'Learn simple dance moves and choreographies with animations' },
  { title: 'Pet Care Simulator', description: 'Adopt a pet, take care of it, and watch it grow' },
];

export const seedIdeas = async (dataSource: DataSource) => {
  const ideasRepository = dataSource.getRepository(Idea);
  const ideas = await ideasRepository.find();

  if (!ideas.length) {
    await ideasRepository.save(ideasToCreate);
    console.log('✅ Ideas seeded');
  } else {
    console.log('ℹ️ Ideas already exist!');
  }
};

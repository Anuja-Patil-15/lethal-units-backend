import { db } from './index.js';
import { textures, collections, products } from './schema.js';

async function seed() {
  console.log('Seeding database...');

  await db.delete(products);
  await db.delete(textures);
  await db.delete(collections);

  const [wavy, curly] = await db
    .insert(textures)
    .values([
      {
        name: 'Raw Indian Wavy',
        slug: 'raw-indian-wavy',
        img: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?q=80&w=800&auto=format&fit=crop',
        description: 'Natural wavy texture, untouched and unprocessed.',
        sortOrder: 1,
      },
      {
        name: 'Raw Indian Curly',
        slug: 'raw-indian-curly',
        img: 'https://images.unsplash.com/photo-1605980776566-0486c3ac7617?q=80&w=800&auto=format&fit=crop',
        description: 'Bouncy, defined curl pattern sourced from a single donor.',
        sortOrder: 2,
      },
    ])
    .returning();

  const [foundation, blend, effortless, illusion] = await db
    .insert(collections)
    .values([
      { name: 'Foundation', slug: 'foundation', description: 'The everyday essential.', sortOrder: 1 },
      { name: 'Blend', slug: 'blend', description: 'Seamless, sleek, polished.', sortOrder: 2 },
      { name: 'Effortless', slug: 'effortless', description: 'Natural and low-maintenance.', sortOrder: 3 },
      { name: 'Illusion', slug: 'illusion', description: 'Undetectable, lace-perfect finish.', sortOrder: 4 },
    ])
    .returning();

  await db.insert(products).values([
    {
      name: 'Raw Indian Wavy 18" Bundle',
      slug: 'raw-indian-wavy-18',
      description: '18 inch raw Indian wavy bundle.',
      priceCents: 18000,
      img: wavy.img,
      textureId: wavy.id,
      collectionId: foundation.id,
    },
    {
      name: 'Raw Indian Curly 20" Closure',
      slug: 'raw-indian-curly-20-closure',
      description: '20 inch closure, raw Indian curly.',
      priceCents: 22000,
      img: curly.img,
      textureId: curly.id,
      collectionId: illusion.id,
    },
  ]);

  console.log('Seed complete.');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

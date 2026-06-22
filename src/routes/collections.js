import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { collections, products } from '../db/schema.js';

const router = Router();

// GET /api/collections
router.get('/', async (req, res) => {
  try {
    const rows = await db.select().from(collections).orderBy(collections.sortOrder);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch collections' });
  }
});

// GET /api/collections/:slug
router.get('/:slug', async (req, res) => {
  try {
    const [row] = await db
      .select()
      .from(collections)
      .where(eq(collections.slug, req.params.slug));
    if (!row) return res.status(404).json({ error: 'Not found' });

    const items = await db
      .select()
      .from(products)
      .where(eq(products.collectionId, row.id));

    res.json({ ...row, products: items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch collection' });
  }
});

export default router;

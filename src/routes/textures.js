import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { textures } from '../db/schema.js';

const router = Router();

// GET /api/textures
router.get('/', async (req, res) => {
  try {
    const rows = await db.select().from(textures).orderBy(textures.sortOrder);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch textures' });
  }
});

// GET /api/textures/:slug
router.get('/:slug', async (req, res) => {
  try {
    const [row] = await db
      .select()
      .from(textures)
      .where(eq(textures.slug, req.params.slug));
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch texture' });
  }
});

export default router;

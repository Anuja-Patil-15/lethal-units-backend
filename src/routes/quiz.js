import { Router } from 'express';
import { db } from '../db/index.js';
import { quizSubmissions } from '../db/schema.js';

const router = Router();

// POST /api/quiz  { answers: string[], email?: string }
router.post('/', async (req, res) => {
  try {
    const { answers, email } = req.body;
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: 'answers array is required' });
    }

    const resultMap = {
      Curly: 'Illusion',
      Wavy: 'Foundation',
      'Natural & effortless': 'Effortless',
      'Sleek & polished': 'Blend',
    };
    const resultCollection = answers.map((a) => resultMap[a]).find(Boolean) || 'Foundation';

    const [row] = await db
      .insert(quizSubmissions)
      .values({
        answers: JSON.stringify(answers),
        resultCollection,
        email: email || null,
      })
      .returning();

    res.status(201).json({ ...row, answers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save quiz submission' });
  }
});

export default router;

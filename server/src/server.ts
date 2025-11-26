import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Get all themes
app.get('/api/themes', async (req, res) => {
  try {
    const themes = await prisma.theme.findMany({
      include: {
        _count: {
          select: { problems: true }
        }
      },
      orderBy: { name: 'asc' }
    });
    res.json(themes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch themes' });
  }
});

// Get single theme
app.get('/api/themes/:id', async (req, res) => {
  try {
    const theme = await prisma.theme.findUnique({
      where: { id: req.params.id },
      include: {
        _count: {
          select: { problems: true }
        }
      }
    });

    if (!theme) {
      return res.status(404).json({ error: 'Theme not found' });
    }

    res.json(theme);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch theme' });
  }
});

// Create new theme
app.post('/api/themes', async (req, res) => {
  try {
    const { name, description, color } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Theme name is required' });
    }

    const theme = await prisma.theme.create({
      data: { name, description, color }
    });

    res.status(201).json(theme);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Theme name already exists' });
    }
    res.status(500).json({ error: 'Failed to create theme' });
  }
});

// Get all problems with filters
app.get('/api/problems', async (req, res) => {
  try {
    const { persona, themes, status, sort = 'createdAt' } = req.query;

    const where: any = {};

    if (persona && persona !== 'ALL') {
      where.persona = persona;
    }

    if (status) {
      where.status = status;
    }

    if (themes) {
      const themeIds = (themes as string).split(',');
      where.themes = {
        some: {
          themeId: {
            in: themeIds
          }
        }
      };
    }

    const problems = await prisma.problem.findMany({
      where,
      include: {
        themes: {
          include: {
            theme: true
          }
        }
      },
      orderBy: sort === 'priority' ? { priority: 'desc' } : { createdAt: 'desc' }
    });

    // Transform the response to include themes directly
    const transformedProblems = problems.map(problem => ({
      ...problem,
      tags: JSON.parse(problem.tags),
      themes: problem.themes.map(pt => pt.theme)
    }));

    res.json(transformedProblems);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch problems' });
  }
});

// Get single problem
app.get('/api/problems/:id', async (req, res) => {
  try {
    const problem = await prisma.problem.findUnique({
      where: { id: req.params.id },
      include: {
        themes: {
          include: {
            theme: true
          }
        }
      }
    });

    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    const transformedProblem = {
      ...problem,
      tags: JSON.parse(problem.tags),
      themes: problem.themes.map(pt => pt.theme)
    };

    res.json(transformedProblem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch problem' });
  }
});

// Create new problem
app.post('/api/problems', async (req, res) => {
  try {
    const { title, description, persona, themeIds, priority, status, tags } = req.body;

    if (!title || !description || !persona) {
      return res.status(400).json({ error: 'Title, description, and persona are required' });
    }

    if (!themeIds || themeIds.length === 0) {
      return res.status(400).json({ error: 'At least one theme is required' });
    }

    const problem = await prisma.problem.create({
      data: {
        title,
        description,
        persona,
        priority: priority || 'MEDIUM',
        status: status || 'NEW',
        tags: JSON.stringify(tags || []),
        themes: {
          create: themeIds.map((themeId: string) => ({
            theme: {
              connect: { id: themeId }
            }
          }))
        }
      },
      include: {
        themes: {
          include: {
            theme: true
          }
        }
      }
    });

    const transformedProblem = {
      ...problem,
      tags: JSON.parse(problem.tags),
      themes: problem.themes.map(pt => pt.theme)
    };

    res.status(201).json(transformedProblem);
  } catch (error) {
    console.error('Error creating problem:', error);
    res.status(500).json({ error: 'Failed to create problem' });
  }
});

// Update problem
app.put('/api/problems/:id', async (req, res) => {
  try {
    const { title, description, persona, themeIds, priority, status, tags } = req.body;

    // First, delete existing theme relations
    await prisma.problemTheme.deleteMany({
      where: { problemId: req.params.id }
    });

    const problem = await prisma.problem.update({
      where: { id: req.params.id },
      data: {
        title,
        description,
        persona,
        priority,
        status,
        tags: JSON.stringify(tags || []),
        themes: themeIds ? {
          create: themeIds.map((themeId: string) => ({
            theme: {
              connect: { id: themeId }
            }
          }))
        } : undefined
      },
      include: {
        themes: {
          include: {
            theme: true
          }
        }
      }
    });

    const transformedProblem = {
      ...problem,
      tags: JSON.parse(problem.tags),
      themes: problem.themes.map(pt => pt.theme)
    };

    res.json(transformedProblem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update problem' });
  }
});

// Delete problem
app.delete('/api/problems/:id', async (req, res) => {
  try {
    await prisma.problem.delete({
      where: { id: req.params.id }
    });

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete problem' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit();
});

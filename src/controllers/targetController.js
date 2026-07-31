import { db } from '../db/index.js';
import { targets, sections } from '../db/schema.js';
import { eq, desc } from 'drizzle-orm';

// --- TARGET CONTROLLERS ---

export const getTargets = async (req, res) => {
  try {
    const list = await db.select().from(targets).orderBy(desc(targets.createdAt));
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTarget = async (req, res) => {
  try {
    const { title, detail, section, deadline, priority, status, remarks, assignedDate } = req.body;

    if (!title || !section) {
      return res.status(400).json({ error: 'Title and section are required.' });
    }

    const [newTarget] = await db.insert(targets).values({
      title,
      detail: detail || '',
      section,
      deadline,
      priority: priority || 'Medium',
      status: status || 'Not Started',
      remarks: remarks || '',
      assignedDate: assignedDate || new Date().toISOString().slice(0, 10),
    }).returning();

    res.status(201).json(newTarget);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTarget = async (req, res) => {
  try {
    const { id } = req.params;
    const patch = req.body;

    const [updated] = await db
      .update(targets)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(targets.id, Number(id)))
      .returning();

    if (!updated) {
      return res.status(404).json({ error: 'Target not found.' });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTarget = async (req, res) => {
  try {
    const { id } = req.params;
    const [deleted] = await db.delete(targets).where(eq(targets.id, Number(id))).returning();

    if (!deleted) {
      return res.status(404).json({ error: 'Target not found.' });
    }

    res.json({ message: 'Target deleted successfully', id: deleted.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// --- SECTION CONTROLLERS ---

export const getSections = async (req, res) => {
  try {
    const list = await db.select().from(sections);
    res.json(list.map((s) => s.name));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createSection = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Section name is required.' });

    const [newSec] = await db.insert(sections).values({ name }).returning();
    res.status(201).json(newSec.name);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
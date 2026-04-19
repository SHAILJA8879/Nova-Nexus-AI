import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description } = req.body;
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    if (!title || !description) {
      res.status(400).json({ error: 'Title and description are required' });
      return;
    }

    const mockAIResponse = "This task can be completed by sending a professional email to the client.";

    const newRequest = await prisma.request.create({
      data: {
        title,
        description,
        userId,
        aiResponse: mockAIResponse,
      },
    });

    res.status(201).json(newRequest);
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    
    // Simple way to check role: fetch user from DB
    const user = await prisma.user.findUnique({ where: { id: userId } });
    
    let requests;
    if (user?.role === 'ADMIN' || user?.role === 'WORKER') {
      // Agents see all requests
      requests = await prisma.request.findMany({
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, role: true } } }
      });
    } else {
      // Clients see only their own
      requests = await prisma.request.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });
    }

    res.status(200).json(requests);
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const respondToRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { humanResponse } = req.body;
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    // Verify role
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user?.role !== 'ADMIN' && user?.role !== 'WORKER') {
      res.status(403).json({ error: 'Forbidden - Only agents can respond' });
      return;
    }

    if (!humanResponse) {
      res.status(400).json({ error: 'Response is required' });
      return;
    }

    const updatedRequest = await prisma.request.update({
      where: { id: parseInt(id) },
      data: {
        humanResponse,
        status: 'COMPLETED'
      },
    });

    res.status(200).json(updatedRequest);
  } catch (error) {
    console.error('Respond to request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

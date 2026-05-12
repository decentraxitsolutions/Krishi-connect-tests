import { describe, it, expect, vi, beforeEach } from 'vitest';
import { sendSupportMessage } from '@/actions/support';
import { db } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

// Mock DB
vi.mock('@/lib/prisma', () => ({
  db: {
    user: {
      findUnique: vi.fn(),
    },
    supportMessage: {
      create: vi.fn(),
    },
  },
}));

// Mock Clerk server
vi.mock('@clerk/nextjs/server', () => ({
  currentUser: vi.fn(),
}));

describe('actions/support', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('sendSupportMessage', () => {
    it('returns error if user is not logged in', async () => {
      currentUser.mockResolvedValue(null);
      const res = await sendSupportMessage('test message');
      expect(res.success).toBe(false);
      expect(res.error).toBe('Unauthorized');
    });

    it('creates a support message successfully', async () => {
      currentUser.mockResolvedValue({
        id: 'user_123',
        firstName: 'John',
        lastName: 'Doe',
        emailAddresses: [{ emailAddress: 'john@example.com' }],
      });

      db.user.findUnique.mockResolvedValue({
        id: 'user_123',
        role: 'FARMER',
        farmerProfile: { name: 'John Farmer' },
      });

      db.supportMessage.create.mockResolvedValue({
        id: 'msg_1',
        message: 'test message',
      });

      const res = await sendSupportMessage('test message');
      
      expect(res.success).toBe(true);
      expect(db.supportMessage.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId: 'user_123',
          userName: 'John Farmer',
          message: 'test message',
        }),
      });
    });
  });
});

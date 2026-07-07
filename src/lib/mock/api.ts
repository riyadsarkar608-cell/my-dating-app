import { featuredMockUsers, mockUsers } from '@/lib/mock/mockUsers';
import { mockInterests } from '@/lib/mock/mockInterests';
import type { DatingProfile } from '@/types/user';

const wait = (ms = 420) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  async getFeaturedProfiles(): Promise<DatingProfile[]> {
    await wait();
    return featuredMockUsers;
  },
  async getFeedProfiles(): Promise<DatingProfile[]> {
    await wait(560);
    return mockUsers;
  },
  async getInterestOptions(): Promise<string[]> {
    await wait(200);
    return [...mockInterests];
  },
  async getProfileById(id: string): Promise<DatingProfile | undefined> {
    await wait(180);
    return mockUsers.find((profile) => profile.id === id);
  },
};

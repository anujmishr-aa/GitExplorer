const request = require('supertest');
const app = require('../index');
const githubService = require('../services/githubService');

// Mock the githubService
jest.mock('../services/githubService');

describe('GitHub Routes', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return a 200 with user and repos fields for a valid username', async () => {
    // Setup mock return values
    const mockUser = {
      login: 'torvalds',
      name: 'Linus Torvalds',
      public_repos: 2,
    };
    
    const mockRepos = [
      { id: 1, name: 'linux', full_name: 'torvalds/linux' },
      { id: 2, name: 'test-repo', full_name: 'torvalds/test-repo' }
    ];

    githubService.fetchUserProfile.mockResolvedValue(mockUser);
    githubService.fetchUserRepos.mockResolvedValue(mockRepos);

    const response = await request(app).get('/api/github/user/torvalds');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('user');
    expect(response.body).toHaveProperty('repos');
    expect(response.body.user.login).toBe('torvalds');
    expect(response.body.repos.length).toBe(2);
    expect(response.body.repos[0].name).toBe('linux');
    expect(response.body.totalRepos).toBe(2);
  });

  it('should return a 404 with an error field for a non-existent username', async () => {
    // Setup mock to throw 404 error
    const notFoundError = new Error('User not found');
    notFoundError.status = 404;
    
    githubService.fetchUserProfile.mockRejectedValue(notFoundError);
    githubService.fetchUserRepos.mockResolvedValue([]);

    const response = await request(app).get('/api/github/user/thisuserdoesnotexist999');

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toBe('User not found');
  });
});

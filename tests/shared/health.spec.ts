import { describe, it, expect } from 'vitest';
import { checkHealth } from '../../src/shared/health';

describe('Health Check', () => {
  it('should return status OK and timestamp', () => {
    const result = checkHealth();
    
    expect(result.status).toBe('OK');
    expect(result.timestamp).toBeInstanceOf(Date);
  });

  it('should return correct timestamp', () => {
    const before = new Date();
    const result = checkHealth();
    const after = new Date();

    expect(result.timestamp.getTime()).toBeGreaterThanOrEqual(before.getTime());
    expect(result.timestamp.getTime()).toBeLessThanOrEqual(after.getTime());
  });
});
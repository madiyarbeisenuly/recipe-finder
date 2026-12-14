import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage.js';

describe('useLocalStorage', () => {
  it('reads the stored value and persists updates', () => {
    window.localStorage.setItem('color', JSON.stringify('red'));
    const { result } = renderHook(() => useLocalStorage('color', 'blue'));
    expect(result.current[0]).toBe('red');

    act(() => result.current[1]('green'));
    expect(result.current[0]).toBe('green');
    expect(JSON.parse(window.localStorage.getItem('color'))).toBe('green');
  });

  it('falls back to the initial value when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage('empty', 42));
    expect(result.current[0]).toBe(42);
  });
});

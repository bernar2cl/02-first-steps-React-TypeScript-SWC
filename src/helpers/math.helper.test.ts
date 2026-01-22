import { describe, expect, test } from 'vitest';
import { add, divide, multiply, subtract } from './math.helper';

describe('add', () => {
  test('should add two positives numbers', () => {
    // ! 1. Arrange
    const a = 1;
    const b = 2;

    // ! 2. Act
    const result = add(a, b);

    // ! 3. Assert
    expect(result).toBe(a + b);
  });
  test('should add two positives numbers', () => {
    // ! 1. Arrange
    const a = 1;
    const b = 0;

    // ! 2. Act
    const result = add(a, b);

    // ! 3. Assert
    expect(result).toBe(a + b);
  });
});

describe('subtract', () => {
  test('should subtract two positives numbers  4-6', () => {
    // ! 1. Arrange
    const a = 4;
    const b = 6;

    // ! 2. Act
    const result = subtract(a, b);

    // ! 3. Assert
    expect(result).toBe(a - b);
  });
  test('should subtract two negative numbers -4 -9', () => {
    // ! 1.Arrange
    const a = -4;
    const b = -9;

    // ! 2. Act
    const result = subtract(a, b);

    //! 3. Assett
    expect(result).toBe(a - b);
  });
});
describe('multiply', () => {
  test('should multiply two positives numbers 4 * 2', () => {
    // ! 1. Arrange
    const a = 4;
    const b = 2;

    // ! 2. Act
    const result = multiply(a, b);

    // ! 3. Assert
    expect(result).toBe(a * b);
  });
  test('should multiply two positives numbers 5 * 0', () => {
    // ! 1. Arrange
    const a = 5;
    const b = 0;

    // ! 2. Act
    const result = multiply(a, b);

    // ! 3. Assert
    expect(result).toBe(a * b);
  });
  describe('divid', () => {
    test('should divid two positives numbers 2 / 4', () => {
      // ! 1. Arrange
      const a = 2;
      const b = 4;

      // ! 2. Act
      const result = divide(a, b);

      // !3. Assert
      expect(result).toBe(a / b);
    });
    test('should divid two positives numbers -2 / -4', () => {
      // ! 1. Arrange
      const a = -2;
      const b = -4;

      // ! 2. Act
      const result = divide(a, b);

      // !3. Assert
      expect(result).toBe(a / b);
    });
  });
});

import { isPalindrome } from './palindrome.kata';

describe('Palindrome', () => {
  it('should return false when input is not palindrome and in lowercase', () => {
    const result = isPalindrome('boy');
    expect(result).toBe(false);
  });

  it('should return true when input is palindrome and in lowercase', () => {
    const result = isPalindrome('bob');
    expect(result).toBe(true);
  });

  it('should return false when input is not palindrome and contains spaces', () => {
    const result = isPalindrome('boy ');
    expect(result).toBe(false);
  });

  it('should return true when input is palindrome and contains spaces', () => {
    const result = isPalindrome('nurses run');
    expect(result).toBe(true);
  });

  it('should return false when input is not palindrome and have uppercase as well', () => {
    const result = isPalindrome('Gob');
    expect(result).toBe(false);
  });

  it('should return true when input is palindrome and have uppercase as well', () => {
    const result = isPalindrome('Bob');
    expect(result).toBe(true);
  });

  it('should return true when input is empty string', () => {
    const result = isPalindrome('');
    expect(result).toBe(true);
  });

  it('should return false when input is not palindrome and contains number', () => {
    const result = isPalindrome('a12a');
    expect(result).toBe(false);
  });

  it('should return true when input is palindrome and contains number', () => {
    const result = isPalindrome('a1a');
    expect(result).toBe(true);
  });
});

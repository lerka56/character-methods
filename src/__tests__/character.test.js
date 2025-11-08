import Character from '../js/Character.js';
import Bowerman from '../js/Bowerman.js';
import Swordsman from '../js/Swordsman.js';
import Magician from '../js/Magician.js';
import Daemon from '../js/Daemon.js';
import Undead from '../js/Undead.js';
import Zombie from '../js/Zombie.js';

describe('Character class', () => {
  test('should create character with valid name and type', () => {
    const character = new Character('Hero', 'Bowman');
    expect(character.name).toBe('Hero');
    expect(character.type).toBe('Bowman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
  });

  test('should throw error for invalid name length', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
    expect(() => new Character('VeryLongNameHere', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error for invalid type', () => {
    expect(() => new Character('Hero', 'InvalidType')).toThrow('Неверный тип персонажа');
  });
});

describe('Character subclasses', () => {
  test('Bowman should have correct stats', () => {
    const bowman = new Bowerman('Legolas');
    expect(bowman.attack).toBe(25);
    expect(bowman.defence).toBe(25);
  });

  test('Swordsman should have correct stats', () => {
    const swordsman = new Swordsman('Aragorn');
    expect(swordsman.attack).toBe(40);
    expect(swordsman.defence).toBe(10);
  });

  test('Magician should have correct stats', () => {
    const magician = new Magician('Gandalf');
    expect(magician.attack).toBe(10);
    expect(magician.defence).toBe(40);
  });

  test('Daemon should have correct stats', () => {
    const daemon = new Daemon('Balrog');
    expect(daemon.attack).toBe(10);
    expect(daemon.defence).toBe(40);
  });

  test('Undead should have correct stats', () => {
    const undead = new Undead('Nazgul');
    expect(undead.attack).toBe(25);
    expect(undead.defence).toBe(25);
  });

  test('Zombie should have correct stats', () => {
    const zombie = new Zombie('Walker');
    expect(zombie.attack).toBe(40);
    expect(zombie.defence).toBe(10);
  });
});

describe('Character methods - levelUp', () => {
  test('levelUp should increase level and stats by 20%', () => {
    const character = new Bowerman('Test');
    character.levelUp();
    expect(character.level).toBe(2);
    expect(character.attack).toBe(30); // 25 * 1.2 = 30
    expect(character.defence).toBe(30); // 25 * 1.2 = 30
    expect(character.health).toBe(100);
  });

  test('levelUp should throw error for dead character', () => {
    const character = new Bowerman('Test');
    character.health = 0;
    expect(() => character.levelUp()).toThrow('Нельзя повысить уровень умершего');
  });

  test('levelUp should work with negative health', () => {
    const character = new Bowerman('Test');
    character.health = -10;
    expect(() => character.levelUp()).toThrow('Нельзя повысить уровень умершего');
  });

  test('multiple levelUps should work correctly', () => {
    const character = new Bowerman('Test');
    character.levelUp();
    character.levelUp();
    expect(character.level).toBe(3);
    expect(character.attack).toBe(36); // 25 * 1.2 * 1.2 = 36
    expect(character.defence).toBe(36); // 25 * 1.2 * 1.2 = 36
  });
});

describe('Character methods - damage', () => {
  test('damage should decrease health considering defence', () => {
    const character = new Bowerman('Test'); // defence = 25
    character.damage(40);
    // damage = 40 * (1 - 25/100) = 40 * 0.75 = 30
    expect(character.health).toBe(70); // 100 - 30 = 70
  });

  test('damage should not decrease health below 0', () => {
    const character = new Bowerman('Test');
    character.damage(200);
    expect(character.health).toBe(0);
  });

  test('damage should not affect dead character', () => {
    const character = new Bowerman('Test');
    character.health = 0;
    character.damage(50);
    expect(character.health).toBe(0);
  });

  test('damage with high defence should reduce minimal damage', () => {
    const character = new Magician('Test'); // defence = 40
    character.damage(50);
    // damage = 50 * (1 - 40/100) = 50 * 0.6 = 30
    expect(character.health).toBe(70);
  });

  test('damage with low defence should reduce significant damage', () => {
    const character = new Swordsman('Test'); // defence = 10
    character.damage(50);
    // damage = 50 * (1 - 10/100) = 50 * 0.9 = 45
    expect(character.health).toBe(55);
  });

  test('damage calculation with decimal result', () => {
    const character = new Undead('Test'); // defence = 25
    character.damage(33);
    // damage = 33 * (1 - 25/100) = 33 * 0.75 = 24.75
    expect(character.health).toBe(75.25);
  });

  test('damage with zero points should not change health', () => {
    const character = new Bowerman('Test');
    character.damage(0);
    expect(character.health).toBe(100);
  });

  test('damage with negative points should not change health', () => {
    const character = new Bowerman('Test');
    character.damage(-10);
    expect(character.health).toBe(100);
  });
});

describe('Integration tests', () => {
  test('levelUp after damage should restore health', () => {
    const character = new Bowerman('Test');
    character.damage(50);
    expect(character.health).toBeLessThan(100);
    character.levelUp();
    expect(character.health).toBe(100);
  });

  test('damage after levelUp should use new stats', () => {
    const character = new Bowerman('Test');
    character.levelUp(); // defence becomes 30
    character.damage(40);
    // damage = 40 * (1 - 30/100) = 40 * 0.7 = 28
    expect(character.health).toBe(72);
  });
});

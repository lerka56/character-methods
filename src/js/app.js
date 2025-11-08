import Bowerman from './Bowerman.js';
import Swordsman from './Swordsman.js';
import Magician from './Magician.js';
import Zombie from './Zombie.js';

// Демонстрация работы методов
console.log('=== Демонстрация методов levelUp и damage ===');

const bowman = new Bowerman('Legolas');
console.log('Создан лучник:', bowman);

// Демонстрация levelUp
bowman.levelUp();
console.log('После levelUp:', bowman);

// Демонстрация damage
bowman.damage(50);
console.log('После получения 50 урона:', bowman);

// Демонстрация с мечником
const swordsman = new Swordsman('Aragorn');
console.log('\nСоздан мечник:', swordsman);
swordsman.damage(30);
console.log('После получения 30 урона:', swordsman);

// Демонстрация с магом
const magician = new Magician('Gandalf');
console.log('\nСоздан маг:', magician);
magician.damage(40);
console.log('После получения 40 урона:', magician);
magician.levelUp();
console.log('После levelUp:', magician);

// Демонстрация ошибки при levelUp мертвого персонажа
const zombie = new Zombie('Walker');
zombie.health = 0;
console.log('\nПопытка levelUp мертвого персонажа:');
try {
  zombie.levelUp();
} catch (error) {
  console.log('Ошибка:', error.message);
}

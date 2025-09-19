class Monster {
	/**
	 * Creates a monster
	 * @param {number} hp 
	 * @param {number} exp 
	 * @param {string} type 
	 */
	constructor(hp, exp, type) {
		this.hp = hp;
		this.exp = exp;
		this.type = type;
	}

	/**
	 * The monster takes 2 hp damage
	 * @returns {void}
	 */
	hurt() {
		this.hp = this.hp - 2;
		console.log(this.type + " takes damage");
		if (this.hp <= 0) {
			this.die();
		}
	}

	/**
	 * 
	 */
	die() {
		console.log(this.type + " died");
	}
}

const goblin = new Monster(10, 10, "Goblin");
const orc = new Monster(30, 100, "Orc");

console.log(goblin.hp);
goblin.hurt()
goblin.hurt()
goblin.hurt()
goblin.hurt()
goblin.hurt();
console.log(goblin);

goblin.hurt();
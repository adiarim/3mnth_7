// // ООП - объектно-ориентированное программирование

// const cat = {
//     name: "Barsik",
//     gender: "male",
//     height: 24,
//     weight: 5,
//     breed: "syamskya",
//     age: 15,
//     mood: 10,
//     voice() {
//         console.log("Meow");
        
//     },
// };

// const dog = {
//     name: "Julka",
//     gender: "female",
//     height: 60,
//     weight: 50,
//     breed: "alabay",
//     age: 12,
//     mood: 8,
//     voice() {
//         console.log("Waff");
//     },
// };

// // class, this, new, super
// // new - Создаёт новый пустой объект, Привязывает this к этому объекту
// // this - это ссылка на объект, который вызывает метод.
// // class - это шаблон для создания объектов.
// // super - Вызова конструктора родительского класса

// // 4 принципа ООП в JavaScript - Инкапсуляция, Наследование, Интерполяция, Абстракция.

// class Animal {
//     constructor(name, gender, height, weight, bread, age, mood, voice) {
//         this.name = name;
//         this.gender = gender;
//         this.height = height;
//         this.weight = weight;
//         this.bread = bread;
//         this.age = age;
//         this.mood = mood;
//         this.voiceString = voice;
//     }

//     voice() {
//         console.log(this.voiceString);
//     }
// };

// const cat = new Animal("Barsik","Male", 24, 5, "syamskaya", 15, 10, "Meow"); //констуктор
// console.log(cat);
// const dog = new Animal("Julka", "female", 60, 50, "alabay", 12, 8);

// class Dog extends Animal {
//     commands(commands) {
//         switch (commands) {
//             case "givePaw":
//                 console.log(`${this.name} дал${this.gender === female ? "a" : ""`} вам лапу);
//                 break;
//             default:
//                 console.log(${this.name} не понял${this.gender === female ? "a" : ""} команду);
//                 break;
//         }
//     } 
// };
    
// // после каждого знач надо использовать брейк

const lion = {
  name: "Alex",
  gender: "male",
  height: 120,
  weight: 190,
  age: 10,
  mood: 7,
   voice() {
    console.log("Roooarr!");
  }
  };


class Lion {
    #mood;
    #weight;

  constructor(name, gender, age, height, weight, mood, voiceString) {
    this.name = name;
    this.gender = gender;
    this.age = age;
    this.height = height;
    this.#weight = weight;
    this.#mood = mood;
    this.voiceString = voiceString; 
  }

  voice() {
    console.log(this.#mood);
  }

  eat(food) {
    this.#weight++;
    this.#mood++;
    console.log(
        `Вы покормили ${this.name} ${food} поел${this.gender === "female" ? "a" : ""}. Вес: ${this.#weight}, Настроение: ${this.#mood}`);
  }
}

class DancingLion extends Lion {
    constructor(name, gender, age, height, weight, mood, voiceString, hasTail) {
        super(name, gender, age, height, weight, mood, voiceString);
        this.hasTail = hasTail;
    }


  command(command) {
    switch (command) {
      case "letsEat":
        console.log(`${this.name} поел${this.gender === "female" ? "a" : ""}`);
        break;
      case "letsDance":
        console.log(`${this.name} танцует `);
        break;
      default:
        console.log(`${this.name} не понял${this.gender === "female" ? "a" : "" } команду`);
    }
  }
}


const alex = new DancingLion("Алекс", "male", 10, 120, 190, 7, "Roooarr!");
const simba = new DancingLion("Симба", "male", 8, 110, 180, 9, "Roooar", true);
const nala = new DancingLion("Нала", "female", 8, 105, 170, 8, "Rrrr");
           
alex.command("letsDance");    
nala.eat("Рыбой");
simba.command("letsEat")  





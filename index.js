// 1. დაწერე ფუნქცია , რომელიც არგუმენტად იღებს sec-ს და ითვლის უკუსვლით იქმადე სანამ 0-მდე არ მივა

const countDown = (sec) => {
  let timer = setInterval(() => {
    console.log(sec);
    sec--;
    if (sec <= 0) {
      clearInterval(timer);
      console.log("end");
    }
  }, 1000);
};

// countDown(5);

// 2. დაწერე ფუქნცია ფუქნციას გადააწოდე რიცხვი  და ასევე ლოგე რენდომული რიცხვი იქამდე სანამ ეს გადაცემული და რენდომ რიცხვი არ. დაემთხვევა ერთმამენთს

const match = (num) => {
  let randNum;

  do {
    randNum = Math.floor(Math.random() * 10);
    console.log(randNum);
  } while (randNum !== num);

  console.log("matched", num);
};

// match(5)

// 3.და წერე ფუქნცია რომელიც მიიღებს n და callback-ს როცა n > 27-ზე გაუშვი ეს callback-ი რომელიც დააკონსოლებს რომ ეს ნამდვილად მეტია 27-ზე სხვა შემთხვევაში დააკონსოლე რომ n ნაკლებია

function checkNumber(n, callback) {
  if (n > 27) {
    callback();
  } else {
    console.log(n, "smaller than");
  }
}

// checkNumber(30, () => console.log("greater than"));
// checkNumber(15, () => console.log("smaller"));

// 4.დაწერე ფუქნცია რომელიც პარამეტრად მიიღებს API და დააბრუნებს ამ API-ში მყოფ  4 - users. https://jsonplaceholder.typicode.com/users დაწერე ორივენაირად than/catch & async/await

const getUsers = () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => {
      console.log(data.slice(0, 4));
    })
    .catch((err) => console.error(err));
};

// getUsers()

const getUsers2 = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data.slice(0, 4));
  } catch (err) {
    console.error(err);
  }
};

// getUsers2();

// 5) დააწყვილე reduce-თი ცალკე ვისი ასაკიც მეტია 10 ზე და ვისი ასაკიც ნაკლებია 20

const people = [
  { name: "Giorgi", age: 25 },
  { name: "Nika", age: 15 },
  { name: "Mariam", age: 30 },
  { name: "Luka", age: 18 },
];

const grouped = people.reduce(
  (acc, person) => {
    if (person.age < 20) {
      acc.overTen.push(person);
    } else {
      acc.underTwenty.push(person);
    }

    return acc;
  },
  { overTen: [], underTwenty: [] }
);

// console.log(grouped);


// 6. დაწერე ფუნქცია რომელიც მიიღებს ორ რიცხვს და callback-ს. თუ პირველი მეტია მეორეზე გაუშვი callback და დაუბეჭდე "მეტია", სხვა შემთხვევაში "ნაკლები ან ტოლია".

function compareNumbers(a, b, callback) {
  if (a > b) {
    console.log("მეტია");
    callback();
  } else {
    console.log("ნაკლები ან ტოლია");
  }
}

compareNumbers(10, 5, () => console.log("callback"));
compareNumbers(3, 7, () => console.log("callback"));

// 7.დაწერე reduce, რომელიც დააჯგუფებს - ცალკე 20-ზე მეტ ფასიან რიცხვებს და
// ცალკე 20-ზე ნაკლები ან ტოლი ფასიანი ნივთები
const products = [
  { name: "Mouse", price: 15 },
  { name: "Keyboard", price: 45 },
  { name: "USB Cable", price: 7 },
  { name: "Headphones", price: 29.9 },
  { name: "Webcam", price: 52 }
];

const groupedProducts = products.reduce((acc, curr) => {
    if (curr.price > 20) {
        acc.great.push(curr)
    }else {
        acc.less.push(curr)
    }

    return acc
}, { great: [], less: [] })

console.log(groupedProducts);


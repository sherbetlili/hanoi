interface User {
  id: number;
  name: string;
}

const user: User = {
  id: 1,
  name: "TypeScript Developer"
};

console.log(`Привет, ${user.name}! Проект успешно настроен.`);
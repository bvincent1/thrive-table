const fs = require("fs");
const faker = require("@faker-js/faker").faker;
const process = require("process");
const path = require("path");

const orgs = Array(10)
  .fill(null)
  .map(() => faker.company.name());

const users = [];
for (let i = 1; i <= 1000; i++) {
  users.push({
    id: i.toString(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    city: faker.location.city(),
    registered: faker.date
      .between({ from: "2022-01-01", to: "2025-08-01" })
      .toISOString(),
    organization: faker.helpers.arrayElement(orgs),
  });
}

fs.writeFileSync(
  path.join(process.cwd(), "src/assets/fake_data.json"),
  JSON.stringify(users, null, 2)
);
console.log("Generated 1000 users!");


import { faker } from "@faker-js/faker";

const countries = ["United States", "Canada", "Ukraine"];
const cities = ["New York", "Chicago", "Los Angeles", "Boston", "Seattle"];

export function generateCheckoutData() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    firstName,
    lastName,
    email: `test.${faker.string.alphanumeric(10).toLowerCase()}@example.com`,
    country: countries[Math.floor(Math.random() * countries.length)],
    city: cities[Math.floor(Math.random() * cities.length)],
    address: faker.location.streetAddress(),
    zipCode: faker.location.zipCode(),
    phone: faker.phone.number()
  };
}


export function generatePaymentData() {
  return {
    cardType: "Visa",
    cardholderName: faker.person.fullName(),
    cardNumber: "4111111111111111",
    expireMonth: String(faker.number.int({ min: 1, max: 12 })),
    expireYear: String(faker.number.int({ min: 2027, max: 2040 })),
    cardCode: faker.string.numeric(3)
  };
}

export function generatePONumber() {
  return `PO-${faker.string.numeric(8)}`;
}
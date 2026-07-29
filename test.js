import formatUser, {
  mergeSettings,
  sumAll,
  splitProps,
} from "./syntax-utils.js"

const user = {
  name: "David",
  age: 25,
  city: "New York",
  email: "david@example.com",
  password: "password123",
  ssn: "489-36-8350",
}

// prints user name, age, and city
console.log(formatUser(user))

// splits password and ssn to display only non-sensitive data
console.log(splitProps(user))

const defaults = {
  color: "red",
  font: "Arial",
  backgroundColor: "white",
  isClicked: false,
}
const overrides = { color: "green", isClicked: true }

// merges defaults and overrides, where overrides values win over defaults
console.log(mergeSettings(defaults, overrides))

// gets the total sum of the numbers
console.log(sumAll(5, 6, 7, 8))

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

console.log(formatUser(user))
console.log(splitProps(user))

const defaults = {
  color: "red",
  font: "Arial",
  backgroundColor: "white",
  isClicked: false,
}
const overrides = { color: "green", isClicked: true }

console.log(mergeSettings(defaults, overrides))
console.log(
  `Defaults has ${sumAll(defaults)} properties, while Overrides has ${sumAll(overrides)} properties`,
)

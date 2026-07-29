export default function formatUser({ name, age, city }) {
  return `${name} (${age}) from ${city}`
}

function mergeSettings(defaults, overrides) {
  return { ...defaults, ...overrides }
}

function sumAll(...nums) {
  return nums.reduce((a, b) => a + b, 0)
}

function splitProps({ password, ssn, ...publicProfile }) {
  return publicProfile
}

export { mergeSettings, sumAll, splitProps }

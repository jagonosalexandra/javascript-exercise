export default function formatUser({ name, age, city }) {
  return `${name} (${age}) from ${city}`
}

function mergeSettings(defaults, overrides) {
  const merge = { ...defaults, ...overrides }

  return merge
}

function sumAll(...nums) {
  return Object.keys(nums[0]).length
}

function splitProps({ password, ssn, ...publicProfile }) {
  return publicProfile
}

export { mergeSettings, sumAll, splitProps }

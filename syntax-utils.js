export default function formatUser({ name, age, city }) {
  return `${name} (${age}) from ${city}`
}

function sumAll(...nums) {
  return Object.keys(nums[0]).length
}

export { sumAll }

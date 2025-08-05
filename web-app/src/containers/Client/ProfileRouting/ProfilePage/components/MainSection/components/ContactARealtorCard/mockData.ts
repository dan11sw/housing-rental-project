




const realEstateVariants = [...Array(6).keys()].map(i=>({
  id: `variant${i}`,
  value: `Вариант ${i}`
}))



export const mockData = {
  realEstateVariants
}
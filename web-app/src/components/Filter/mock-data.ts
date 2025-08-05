




const searchVariants = [{value: 'Иркутск'}, {value: 'Анграск'}]
const allRooms = ['1','2','3','4+'].map(it=>({ id: it, value: it, selected: false }))
allRooms[0].selected = true
const allCostsFrom = [{ name: 'от 2млн', value: 2000000 }, { name: 'от 4млн', value: 4000000 }]
const allCostsTo = [{ name: 'до 10млн', value: 10000000 }, { name: 'до 100млн', value: 100000000 }]



export const mockData = {
  searchVariants,
  allRooms,
  allCostsFrom,
  allCostsTo
}
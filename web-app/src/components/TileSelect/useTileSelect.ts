import {ReactNode, useState} from "react";





export namespace UseTileSelect {
  
  export interface TileData {
    id: any // уникальный идентификатор тайла
    // тип идентификатора тайла: undefined - обычный тайл (simple tile),
    // 'special' - специальный (special tile), при выборе которого может меняться состояние других тайлов
    idType?: undefined|'special'
    value: ReactNode // отображаемое значение
    selected?: undefined|boolean // выбран ли тайл визуально
  }
  
  // get
  
  
  
  
  
  export const useTileSelect = (data: TileData[]) => {
    
    const [tileData, setTileData] = useState(data)
    
    // извлечь все выбранные простые id
    const extractSimpleSelectedIds = (data: TileData[]) =>
      data.filter(it=>it.idType===undefined && it.selected).map(it=>it.id)
  
    // бэкап выбранных простых id
    const [simpleIdsBackup, setSimpleIdsBackup] = useState(()=>extractSimpleSelectedIds(data))
    
    const onSelect = (d: TileData) => {
      const { id, idType: type } = d
      
      if (type==='special'){
        if (id==='all') {
          //  save selected ids (if 'nothing'/'all' weren't selected)
          //  deselect all single ids and 'nothing'/'all'
          //  select 'all'
          const allSelected = d.selected
          const nothingSelected = tileData.some(it=>
            it.idType==='special' && it.id==='nothing' && it.selected
          )
          if (!allSelected){
            setTileData(tileData.map(it=>{
              if (it.idType===undefined && it.selected)
                return select(it,false)
              if (it.idType==='special' && it.id==='nothing' && it.selected)
                return select(it,false)
              if (it.idType==='special' && it.id==='all')
                return select(it,true)
              return it
            }))
          } else {
            setTileData(tileData.map(it=>{
              if (it.idType===undefined && !!(it.selected)!==simpleIdsBackup.includes(it.id))
                return select(it,!it.selected)
              if (it.idType==='special' && it.id==='nothing' && it.selected)
                return select(it,false)
              if (it.idType==='special' && it.id==='all')
                return select(it,false)
              return it
            }))
          }
        } else if (id==='nothing'){
          //  save selected ids (if 'all'/'nothing' weren't selected)
          //  deselect all single ids and 'all'/'nothing'
          //  select 'nothing'
          const allSelected = tileData.some(it=>
            it.idType==='special' && it.id==='all' && it.selected
          )
          const nothingSelected = d.selected
          if (!nothingSelected){
            setTileData(tileData.map(it=>{
              if (it.idType===undefined && it.selected)
                return select(it,false)
              if (it.idType==='special' && it.id==='nothing')
                return select(it,true)
              if (it.idType==='special' && it.id==='all' && it.selected)
                return select(it,false)
              return it
            }))
          } else {
            setTileData(tileData.map(it=>{
              if (it.idType===undefined && !!(it.selected)!==simpleIdsBackup.includes(it.id))
                return select(it,!it.selected)
              if (it.idType==='special' && it.id==='nothing')
                return select(it,false)
              if (it.idType==='special' && it.id==='all' && it.selected)
                return select(it,false)
              return it
            }))
          }
        }
      } else if (type===undefined){
        //  deselect 'all' and 'nothing'
        //  add/remove selected id to selected ids
        const newTileData = tileData.map(it=>{
          if (it.idType==='special' && it.id==='all' && it.selected)
            return select(it,false)
          if (it.idType==='special' && it.id==='nothing' && it.selected)
            return select(it,false)
          if (d.id===it.id)
            return select(it,!it.selected)
          return it
        })
        setSimpleIdsBackup(extractSimpleSelectedIds(newTileData))
        setTileData(newTileData)
      }
    }
    
    const getSelectedIds = () => {
      const allSelected = tileData.some(it=>
        it.idType==='special' && it.id==='all' && it.selected
      )
      if (allSelected) return tileData.filter(it=>it.id===undefined).map(it=>it.id)
      
      const nothingSelected = tileData.some(it=>
        it.idType==='special' && it.id==='nothing' && it.selected
      )
      if (nothingSelected) return []
      
      return tileData.filter(it=>it.id===undefined && it.selected).map(it=>it.id)
    }
    
    return { tiles: tileData, onTileSelect: onSelect, getSelectedIds }
  }
  
  
  const select = (data: TileData, selected: boolean) => ({ ...data, selected })
}

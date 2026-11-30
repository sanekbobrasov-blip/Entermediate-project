import React, { useEffect, useState } from 'react'
import { mainApi } from '../servises'

export const HomePage = () => {
  const [data, setData] = useState(null)

  useEffect (() => {
    mainApi.getAllCharacter().then((response) => {
      setData(response?.data);
    })
  }, [])

  return (
    <div>
      {data?.results?.map((el) => {
        return <div>
          <img src="{el?.image}" alt="" />
          <h4>{el?.name}</h4>
        </div>
      })}
    </div>
  )
}
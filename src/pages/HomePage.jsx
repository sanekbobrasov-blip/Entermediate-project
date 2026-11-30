import React, { useEffect, useState } from 'react'
import { mainApi } from '../servises'
import { Char } from '../components/Char'

export const HomePage = () => {

    const [data, setData] = useState(null)

    useEffect(() => {
        mainApi.getAllCharacter().then((response) => {
            setData(response?.data)
        })
    }, [])

    return (
        <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px',
            padding: '20px'
        }}>
            {data?.results?.map((el) => {
                return <Char key={el.id} character={el} />
            })}
        </div>
    )
}
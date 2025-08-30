import { useEffect, useState } from "react"

interface Pokemon {
    id: number
    name: string
    imageUrl: string
}

interface Props {
    id: number
}

export const usePokemon = ({ id }: Props) => {
    const [pokemon, setPokemon] = useState<Pokemon | null>()
    const [isLoading, setIsLoading] = useState(true)

    const getPokemonById = async (id: number) => {
        setIsLoading(true)
        try {
           const reponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
           const data = await reponse.json()
           setPokemon({
            id: data.id,
            name: data.name,
            imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`
           })
           setIsLoading(false)
        } catch (error) {
            if (error instanceof Error)
                console.log(error.message)
        }
    }

    useEffect(() => {
      getPokemonById(id)
    }, [id])
    


    return {
        //properties
        isLoading,
        pokemon,

        formattedId: id.toString().padStart(3, '0'),
        
    }
}
import { Redirect } from 'expo-router'
import React from 'react'

const MoviesApp = () => {
    //return <Redirect href='/home' /> //el profesor lo pone '/home' pero a mi me da error sin '.'
    return <Redirect href={"./(drawer)/inicio"}/>
}

export default MoviesApp

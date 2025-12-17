import { useState } from 'react'
import './App.css'

function App() {

  async function fetchJson(url) {
    const response = await fetch(url);
    const obj = await response.json();
    return obj
  }

  async function getChefBirthday(id) {
    let recipe

    try{
      recipe = await fetchJson(`https://dummyjson.com/recipes/${id}`)
    }catch(error){
      throw new Error (`Non posso recuperare la ricetta con id ${id}`)
    }

    
    const chef = await fetchJson(`https://dummyjson.com/users/${recipe.userId}`)
    return chef.birthDate
  }

  
  getChefBirthday(2)
  .then(birthday => console.log("Data di nascita dello chef:", birthday))
  .catch(error => console.error("Errore:", error.message));

  return (
    <>

    </>
  )
}

export default App

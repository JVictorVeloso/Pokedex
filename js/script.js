const pokemonName = document.querySelector('.pokemon__name')
const pokemonNumber = document.querySelector('.pokemon__number')
const pokemonImage = document.querySelector('.pokemon__image')
const pokemonTypes = document.querySelector('.pokemon__types')
const favoriteBtn = document.querySelector('.favorite-btn')

const form = document.querySelector('.form')
const input = document.querySelector('.input__search')
const buttonPrev = document.querySelector('.btn-prev')
const buttonNext = document.querySelector('.btn-next')
const buttonRandom = document.querySelector('.btn-random')
const buttonShiny = document.querySelector('.btn-shiny')

let searchPokemon = 1
let isShinyMode = false

const fetchPokemon = async (pokemon) => {
  const APIResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemon}`
  )

  if (APIResponse.status === 200) {
    const data = await APIResponse.json()
    return data
  }
}

const renderPokemon = async (pokemon) => {
  pokemonName.innerHTML = 'Loading...'
  pokemonNumber.innerHTML = ''
  pokemonTypes.innerHTML = ''
  pokemonImage.classList.add('loading')

  const data = await fetchPokemon(pokemon)

  if (data) {
    pokemonImage.style.display = 'block'
    pokemonName.innerHTML = data.name
    pokemonNumber.innerHTML = data.id

    // Renderizar tipos
    const types = data.types
      .map((type) => {
        return `<span class="pokemon__type type-${type.type.name}">${type.type.name}</span>`
      })
      .join('')
    pokemonTypes.innerHTML = types

    // Imagem (normal ou shiny)
    const imageKey = isShinyMode ? 'front_shiny' : 'front_default'
    pokemonImage.src =
      data['sprites']['versions']['generation-v']['black-white']['animated'][
        imageKey
      ] ||
      data['sprites'][imageKey] ||
      data['sprites']['front_default']

    pokemonImage.classList.remove('loading')
    input.value = ''
    searchPokemon = data.id

    // Atualizar botão de favorito
    updateFavoriteButton(data.id)
  } else {
    pokemonImage.style.display = 'none'
    pokemonName.innerHTML = 'Not found :c'
    pokemonNumber.innerHTML = ''
    pokemonTypes.innerHTML = ''
    pokemonImage.classList.remove('loading')
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  renderPokemon(input.value.toLowerCase())
})

buttonPrev.addEventListener('click', () => {
  if (searchPokemon > 1) {
    searchPokemon -= 1
    renderPokemon(searchPokemon)
  }
})

buttonNext.addEventListener('click', () => {
  if (searchPokemon < 1010) {
    // Limite atual da PokéAPI
    searchPokemon += 1
    renderPokemon(searchPokemon)
  }
})

// Sistema de Favoritos
const getFavorites = () => {
  return JSON.parse(localStorage.getItem('pokemonFavorites')) || []
}

const saveFavorites = (favorites) => {
  localStorage.setItem('pokemonFavorites', JSON.stringify(favorites))
}

const toggleFavorite = (pokemonId) => {
  const favorites = getFavorites()
  const index = favorites.indexOf(pokemonId)

  if (index > -1) {
    favorites.splice(index, 1)
  } else {
    favorites.push(pokemonId)
  }

  saveFavorites(favorites)
  updateFavoriteButton(pokemonId)
}

const updateFavoriteButton = (pokemonId) => {
  const favorites = getFavorites()
  const isFavorited = favorites.includes(pokemonId)

  favoriteBtn.classList.toggle('favorited', isFavorited)
  favoriteBtn.querySelector('.heart').textContent = isFavorited ? '♥' : '♡'
}

// Event Listeners
favoriteBtn.addEventListener('click', () => {
  if (searchPokemon) {
    toggleFavorite(searchPokemon)
  }
})

buttonRandom.addEventListener('click', () => {
  const randomId = Math.floor(Math.random() * 1010) + 1
  renderPokemon(randomId)
})

buttonShiny.addEventListener('click', () => {
  isShinyMode = !isShinyMode
  buttonShiny.style.background = isShinyMode ? '#ffd700' : '#444'
  buttonShiny.style.color = isShinyMode ? '#000' : '#fff'
  renderPokemon(searchPokemon)
})

// Navegação por teclado
document.addEventListener('keydown', (event) => {
  if (document.activeElement !== input) {
    switch (event.key) {
      case 'ArrowLeft':
        if (searchPokemon > 1) {
          searchPokemon -= 1
          renderPokemon(searchPokemon)
        }
        break
      case 'ArrowRight':
        if (searchPokemon < 1010) {
          searchPokemon += 1
          renderPokemon(searchPokemon)
        }
        break
      case ' ':
        event.preventDefault()
        const randomId = Math.floor(Math.random() * 1010) + 1
        renderPokemon(randomId)
        break
      case 'f':
        if (searchPokemon) {
          toggleFavorite(searchPokemon)
        }
        break
    }
  }
})

renderPokemon(searchPokemon)

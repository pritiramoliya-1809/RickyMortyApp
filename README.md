# RickyMortyApp

RickyMortyApp is a React Native application built using the public Rick and Morty API. The app allows users to explore characters, episodes, and locations from the series with smooth pagination, search functionality, and favourites management.

The project was built with a focus on clean architecture, reusable components, performance optimization, and scalable folder structure.

---

# Features

## Characters
- Infinite scrolling character list
- Debounced search functionality
- Character detail screen
- Status indicators (Alive, Dead, Unknown)
- Add/remove favourites

## Character Detail
- Character image and information
- Species, gender, origin, and location details
- Favourite toggle functionality

## Episodes
- Infinite scrolling episodes list
- Episodes grouped by season
- Episode metadata display

## Locations
- Infinite scrolling locations feed
- Location type, dimension, and residents count

## Favourites
- Stores favourite characters using Redux Toolkit
- Displays saved favourite IDs

---

# Tech Stack

- React Native
- TypeScript
- React Navigation
- TanStack React Query
- Redux Toolkit
- React Redux
- Axios
- React Native Gesture Handler
- React Native Reanimated

---

# Architecture Highlights

- Modular and scalable folder structure
- Reusable UI components
- Feature-based architecture
- Centralized API layer
- React Query for caching and pagination
- Redux Toolkit for state management
- Typed API responses using TypeScript
- Optimized FlatList rendering
- Debounced API search handling

---

# Navigation Structure

## Bottom Tabs
- Characters
- Episodes
- Locations
- Favourites

## Stack Navigation
### Characters Stack
- CharacterListScreen
- CharacterDetailScreen

---

# API

The application uses the public Rick and Morty API:

https://rickandmortyapi.com/api

### API Services
- Character Service
- Episode Service
- Location Service

---

# State Management

Redux Toolkit is used for managing favourites globally.

Files:
- `src/features/favourites/favourites.slice.ts`
- `src/store/store.ts`

---

# Project Structure

```txt
src
 ┣ api
 ┣ components
 ┣ features
 ┣ hooks
 ┣ navigation
 ┣ providers
 ┣ store
 ┣ styles
 ┣ types
 ┗ utils
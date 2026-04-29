import React from 'react'

const Persons = ({personsToShow , deletePerson }) => {
  return (
    personsToShow.map((person) => (
        <p key={person.id}>
          {person.name} {person.number}
          <button onClick={() => deletePerson(person.id, person.name)}>Delete</button>
        </p>
        
      ))
  );
}

export default Persons
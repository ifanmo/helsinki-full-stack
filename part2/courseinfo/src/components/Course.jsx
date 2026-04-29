const Header = ({course}) => <h1>{course}</h1>

const Part = ({name, exercises}) => {
  return (
    <>
      <h2>{name}</h2>
      <p> Number of exercises: {exercises}</p>
    </>
  )
}

const Content = ({parts}) => {
  return (
    parts.map(part => <Part key={part.name} name={part.name} exercises={part.exercises}/>)

  )
}


const Total = ({parts}) => {
  const result = parts.reduce(function( acc, obj) { return acc + obj.exercises; }, 0);

  return (
    <h3>Total number of exercises: {result}</h3>
  )
}

const Course = ({course, parts}) => {
  return (
  <div>
  <Header course={course}/>
  <Content parts={parts}/>
  <Total parts={parts}/>
  </div>
  )
}

export default Course;
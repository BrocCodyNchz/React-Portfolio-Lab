import './App.css'

const styles = {
  h1: {
    color:`#FFFFFFF`,
  },
  h2: {
    color:`#FFFFFFF`,
  },
  h3: {
    color:`#FFFFFFF`,
  },
  ul: {
    listStyleType: `none`,
    padding: 0,
    margin: 0,
  }
}


const App = () => {
  const profile = {
  name: `Cody McFarland`,
  title: `Dev-In-Training`,
  bio: `I am currently attending a Software Enginnering Bootcamp through General Assembly, learning to create modern solutions for modern problems.`,
};

  const mySkills = [
  {
    name:'JavaScript',
    comfort: 7,
    frontEnd: true,
    backend: true
  },
  {
    name:'CSS',
    comfort: 8,
    frontEnd: true,
    backend: false
  },
  {
    name:'HTML',
    comfort: 8,
    frontEnd: true,
    backend: false
  },
];

return (
  <div>
    <h1 style={styles.h1}>{profile.name}</h1>
    <h2 style={styles.h2}>{profile.title}</h2>
    <a href="https://github.com/BrocCodyNchz">Check Out My Github</a>
    
    <h3 style={styles.h3}>About Me</h3>
    <p>{profile.bio}</p>

    <h3 style={styles.h3}>Skills</h3>
    <ul style={styles.ul}>
      {mySkills.map((skill) => (
        <li key={skill.name} style={{ marginBottom: `8px`}}>
          <strong>{skill.name}</strong> - Comfort: {skill.comfort}/10
          {skill.frontEnd && <em> [Frontend]</em>}
          {skill.backend && <em> [Backend]</em>}
        </li>
      ))}
    </ul>
    

  </div>

)}

export default App;

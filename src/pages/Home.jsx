import { Link } from 'react-router-dom'
import { examples } from '../examples/exampleList'
import './Home.css'

function Home() {
  const categories = examples.reduce((acc, example) => {
    if (!acc[example.category]) {
      acc[example.category] = []
    }
    acc[example.category].push(example)
    return acc
  }, {})

  return (
    <div className="home">
      <h1>Cesium.js 示例集合</h1>
      {Object.entries(categories).map(([category, items]) => (
        <div key={category} className="category">
          <h2>{category}</h2>
          <ul className="example-list">
            {items.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default Home

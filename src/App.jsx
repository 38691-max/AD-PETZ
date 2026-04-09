import './App.css'
import Logo from "./assets/petz.png"
import ClubZ from "./assets/CLUBZ.jpg"
import AreiaHigienica from "./assets/areia-higienica.jpg"
import BandejaHigienica from "./assets/bandeja-higienica.jpg"
import MicroCapsulas from "./assets/microcapsulas.jpg"

function App() {
  // João Victor e Leandro Volpe
  // Para mobile
  const animals = [{
    name: "Cachorro",
    emoji: "🐶"
  }, {
    name: "Gato",
    emoji: "🐱"
  }, {
    name: "Pássaro",
    emoji: "🐦"
  }, {
    name: "Peixe",
    emoji: "🐠",
  },
  {
    name: "Hamster",
    emoji: "🐹"
  },
  {
    name: "Outros...",
    emoji: "🐰"
  }]

  const products = [{
    name: "Areia Higiênica",
    image: AreiaHigienica,
    price: "R$ 39,89"
  }, {
    name: "Bandeja Higiênica",
    image: BandejaHigienica,
    price: "R$ 175,99"
  },
  {
    name: "Micro Cápsulas",
    image: MicroCapsulas,
    price: "R$ 47,99"
  }]

  return (
    <main>
      <header>
        <img src={Logo} width={100} alt="Logo" />
        <input type="text" placeholder='O que seu pet precisa?' />
        <button>🔎</button>
      </header>
      <section>
        <div className="container-card">
          {animals.map((animal) => (
            <div className="card" key={animal.name}>
              <span>{animal.emoji}</span>
              <p>{animal.name}</p>
            </div>
          ))}
        </div>

        <img src={ClubZ} alt="CLUBZ" width={340} height={230} />

        <div className="container-products">
          {products.map((product) => (
            <div className="product-card" key={product.name}>
              <img src={product.image} alt={product.name} width={78} />
              <p>{product.name}</p>
              <p id='price'>{product.price}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App;

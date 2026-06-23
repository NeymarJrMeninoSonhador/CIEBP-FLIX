const homeBtn = document.getElementById('home')
const filmesBtn = document.getElementById('filmes')
const seriesBtn = document.getElementById('series')
const perfilBtn = document.getElementById('perfil')
const catalogoFilmes = document.getElementById('catalogo')







let filmes = [{
    nome: 'titanic', 
    genero: 'Drama'},
    {
        nome: 'Shrek',
        genero: 'animação'
    },
    {
        nome: 'ainda estou aqui',
        genero: 'Ação'
    },
    {
        nome: 'Se eu fosse Você',
        genero: 'Ação'
    },

        {
        nome: 'La casa de Papel',
        genero: 'Ação'
    },

          {
        nome: 'zootopia',
        genero: 'aventura'
    },

            {
        nome: 'Enrolados',
        genero: 'Animação'
    }, {

         nome: 'Minha Mãe é uma peça 2',
        genero: 'Animação'
    }]

  const series = [
  {
    "nome": "Stranger Things",
    "genero": "Ficção Científica"
  },
  {
    "nome": "The Last of Us",
    "genero": "Pós-apocalíptico"
  },
  {
    "nome": "Game of Thrones",
    "genero": "Fantasia"
  },
  {
    "nome": "Breaking Bad",
    "genero": "Drama"
  },
  {
    "nome": "The Crown",
    "genero": "Drama Histórico"
  },
  {
    "nome": "Friends",
    "genero": "Comédia"
  },
  {
    "nome": "Black Mirror",
    "genero": "Antologia"
  },
  {
    "nome": "Succession",
    "genero": "Drama"
  },
  {
    "nome": "Sherlock",
    "genero": "Mistério"
  },
  {
    "nome": "The Office",
    "genero": "Comédia"
  }
]

seriesBtn.addEventListener('click' , () =>{
 catalogoFilmes.innerHTML = ""
 for(let s = 0; s < series.length; s++){
    catalogoFilmes.innerHTML += "<div class='secao-filmes'>" +
    "<h2>" + series[s].nome +
     "</h2>" + "<p>" + series[s].genero + 
   "</p>" + "<button>ASSISTIR</button>" + "</div>"
 }
})

homeBtn.addEventListener('click' , () =>{
  catalogoFilmes.innerHTML = ""


  catalogoFilmes.innerHTML += "<h2>Destaques</h2>"
  for(let d = 0; d < 3; d++){
    let numeroSorteioDoFilme = Math.floor(Math.random()* filmes.length)
    catalogoFilmes.innerHTML += "<div class='secao-filmes'>" +
    "<h2>" + filmes[numeroSorteioDoFilme].nome +
     "</h2>" + "<p>" + filmes[numeroSorteioDoFilme].genero + 
   "</p>" + "<button>ASSISTIR</button>" + "</div>"
  }



})


    





   


filmesBtn.addEventListener('click', () =>{
    catalogoFilmes.innerHTML = ""
    for(let f = 0; f < filmes.length; f++){
   catalogoFilmes.innerHTML += "<div class='secao-filmes'>" + 
   "<h2>" + filmes[f].nome + 
   "</h2>" + "<p>" + filmes[f].genero + 
   "</p>" + "<button>ASSISTIR</button>"
}
})



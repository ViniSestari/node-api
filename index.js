const express = require("express");
const app = express();
app.use(express.json());


const itensMarmitas = [
  {
    id: 1,
    nome: "Marmita Delicia 01",
    descricao: "arroz, feijao, batata frita, bife a cavalo",
    foto: "https://www.shutterstock.com/image-photo/this-dish-bife-cavalo-features-600nw-2644507385.jpg",
    preco: 25.9,
  },
  {
    id: 2,
    nome: "Marmita Delicia 02",
    descricao: "arroz, feijao, batata frita, parmegiana de frango",
    foto: "https://anamariareceitas.com.br/wp-content/uploads/2024/07/5520-768x512.jpg.",
    preco: 24.9,
  },
  {
    id: 3,
    nome: "Marmita Mama Mia",
    descricao: "macarrão molho bolonhesa",
    foto: "https://receitadaboa.com.br/wp-content/uploads/2024/10/Macarronada.jpg",
    preco: 20.5,
  },
  {
    id: 4,
    nome: "Marmita Feijuca",
    descricao: "arroz, feijoada, torresmo, farofa",
    foto: "https://sabores-new.s3.amazonaws.com/public/2024/11/feijoada_1.jpg",
    preco: 28.5,
  },

];

const itensSaladas = [{
        id: 5,
    nome: "Salada Caesar",
    descricao: "alface-romana, croton e molho Caesar",
    foto: "https://static.itdg.com.br/images/1200-630/f6acb58cd0215a6d2118c4a87ebab1fe/153730-original.jpg",
    preco: 12.5,
  },
  {
    id: 6,
    nome: "Salada Caprese",
    descricao:
      "salada italiana composta por fatias de mussarela fresca, tomates e manjericão doce, temperada com sal e azeite",
    foto: "https://cafeinacafe.com.br/wp-content/uploads/2023/02/salada_caprese-1000x1000-1.jpg",
    preco: 12.5,

  },

  {
  id: 7,
  nome: "Salada Grega",
  descricao: "tomate, pepino, cebola roxa, azeitonas e queijo feta",
  foto: "https://alimentesebem.sesisp.org.br/app/uploads/2022/12/GettyImages-1161711740-729x410.jpg",
  preco: 13.5
},

{
  id: 8,
  nome: "Salada Tropical",
  descricao: "mix de folhas, manga, frango grelhado e molho cítrico",
  foto: "https://comidinhasdochef.com/wp-content/uploads/2022/01/Salada-Tropical-com-Manga00.jpg",
  preco: 14.9
}


];

const itensBebidas = [
      {
    id: 9,
    nome: "Coca-Cola 2L",
    descricao: "Refrigerante Coca-Cola 2 litros",
    foto: "https://cdn.awsli.com.br/2500x2500/98/98381/produto/3118837/6ca9c634ea.jpg",
    preco: 10.0,
  },
  {
    id: 10,
    nome: "Suco de laranja 1L",
    descricao: "Suco natural de laranja",
    foto: "https://m.media-amazon.com/images/I/41mXlyVaWnL._AC_UF894,1000_QL80_.jpg",
    preco: 8.5,
  },

  {
  id: 11,
  nome: "Guaraná Antárctica 2L",
  descricao: "Refrigerante Guaraná Antárctica garrafa PET 2 litros",
  foto: "https://www.imigrantesbebidas.com.br/bebida/images/products/full/1885-refrigerante-guarana-antarctica-2l.20250131112123.jpg",
  preco: 9.5
},

{
  id: 12,
  nome: "Chá Gelado Limão 500ml",
  descricao: "Chá gelado sabor limão, refrescante e pouco adoçado",
  foto: "https://drogariaspacheco.vteximg.com.br/arquivos/ids/906271-1000-1000/677078---cha-matte-leao-ice-tea-limao-pet-450ml.jpg?v=637929095941030000",
  preco: 6.0
}

];

app.get("/marmitas", function (req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.send(itensMarmitas);
});

app.get("/marmitas/:id", function (req, res) {
  let id = req.params.id;
  res.send(itensMarmitas[id - 1]);
});

app.get("/saladas", function (req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.send(itensSaladas);
  });

  app.get("/saladas/:id", function (req, res) {
    let id = req.params.id;
    res.send(itensSaladas[id - 1]);
  });

  app.get("/bebidas", function (req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.send(itensBebidas);
  });

    app.get("/bebidas/:id", function (req, res) {
    let id = req.params.id;
    res.send(itensBebidas[id - 1]);
  });

//   res.send("ok");
// });

// // app.post("/cardapio/i", function (req, res) {
// //   let newProduto = req.body.newProduto.trim();
// //   cardapio.push(newProduto);
// //   res.send(`${newProduto}`);
// // });

// app.put("/cardapio/", function (req, res) {
//   let id = req.params.id;
//   let novoNome = req.body.newProduto;
//   let antigoNome = cardapio[id - 1];
//   antigoNome = novoNome;
//   res.send(`${antigoNome} alterado para ${novoNome}`);
// });

// app.delete("/cardapio", function (req, res) {
//   let id = req.params.id;
//   let produto = cardapio[id - 1];
//   cardapio.splice(id - 1, 1);
//   res.send(`${produto} removido com sucesso!`);
// });
app.listen(3000);
 

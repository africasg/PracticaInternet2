
import express from "express"
import cors from "cors"

const app = express();

app.use(cors())
app.use(express.json())

type Libro = {
  _id: string;
  title: string;
  author: string;
  pages: number;
  createdAt: Date;
  updatedAt: Date;
}
const hoy = new Date()
let libros: Libro[] = [{_id: "1", title: "Indigno de ser humano", author: "Osamu Dazai", pages: 130, createdAt: hoy, updatedAt: hoy,},
  { _id: "2", title: "1984", author: "George Orwell", pages: 300, createdAt: hoy, updatedAt: hoy,},
];

app.post("/api/books", (req, res) => {
    const newTitle = req.body.title;
    const newAuthor = req.body.author;
    const newPages = Number(req.body.pages);

    if(typeof(newTitle) == "string" && typeof(newAuthor) == "string" && typeof(newPages) == "number" ){
    const nuevoID = crypto.randomUUID()
    
    const nuevoLibro: Libro = {
      _id: nuevoID,
      title: newTitle,
      author: newAuthor,
      pages: newPages,
      createdAt: hoy,
      updatedAt: hoy,
    }
    libros.push(nuevoLibro);
    res.status(201).json(nuevoLibro);

}else{
    if(typeof(newTitle) !== "string"){
            res.status(400).send("El titulo no es correcto")
        }
        else if(typeof(newAuthor) !== "string"){
            res.status(400).send("El autor no es correcto")
        }
        else if(typeof(newPages) !== "number"){
            res.status(400).send("Las paginas no son correctas")
        }
}
});

//get
app.get("/api/books", (req,res)=>{
    res.status(200).json(libros);
});

//put
app.put("/api/books/:id", (req,res) =>{
  const id = (req.params.id);
    const libro = libros.find((l) => l._id === id);

    if (!libro) {
        res.status(404).json({ message: "No encontrado" });
    }else{
        const {title,author,pages} = req.body;

    if (req.body && typeof req.body !== "object") {
      return res.status(400).json({ message: "Body no existe" });
    }

    if (title && typeof (title) === "string") libro.title = title;
    if (author && typeof (author) === "string") libro.author = author;
    if (typeof (pages) === "number") libro.pages = pages;

    libro.updatedAt = new Date();

    res.status(200).json(libro);
}});

//delete
app.delete("/api/books/:id", (req, res)=>{
    const ID :string = (req.params.id);
    const seguir : boolean = libros.some((n)=> ID === n._id)
    if(!seguir){
        res.status(404).json({message: "No existe el id que quieres borrar"})
    }
    libros = libros.filter((n)=> ID !== n._id); 
    res.status(200).json({message:"Deleted successfully"}); 
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));

    

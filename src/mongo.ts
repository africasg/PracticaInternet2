import {Db, MongoClient} from "mongodb";


let client : MongoClient
let db : Db


export const connectToMongoDb = async (): Promise<void>=>{
    try{
        const urlMongo = "mongodb+srv://user1:user1@clusterprueba.rinwayw.mongodb.net/?appName=ClusterPrueba"
        client = new MongoClient(urlMongo);
        await client.connect(); // si da cualquier error irña al catch directamente
        db = client.db("miPrimeraDB")
            console.log("Conectado a Mongo my g");


    } catch(error){
        console.error("Error al conectar a Mongo");
        process.exit(1); //mata el proceso y que ese hilo deje de ejecutar
    }
  
} 
export const getDB=(): Db => db; //no acceder a esto antes de haberte conectado
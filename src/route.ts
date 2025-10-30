import {Router} from "express";
import { getDB } from "./mongo";


const router = Router();
const coleccion = () => getDB().collection("Clase1");

router.get("/", async (req, res) => {
  try {

    const albums = await coleccion().find().toArray();
    res.status(200).json(albums);
  } catch (error) {
    console.error(error);
    res.status(404).json({ error: "OH HELL NAH" });
  }
});

export default router;
import "dotenv/config";
import { createApp } from "./app.ts";
import { connectToCassandra } from "./Config/CassandraConnection.ts";
import userRouter from './Routing/UserRouting.ts'
const app = createApp();

const port = Number(process.env.API_PORT ?? 4000);








const server = app.listen(port, () => {
  console.log(`JobMatch API listening at http://localhost:${port}`);
});



app.use('/user', userRouter)









app.use('/', (req, res)=>{
    console.log("Wrong http endpoint!")
    res.sendStatus(404)
})
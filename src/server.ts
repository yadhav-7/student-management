import app from './app'

import dotenv from 'dotenv'

dotenv.config()

const PORT = Number(process.env.PORT)||3001

app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`);
})
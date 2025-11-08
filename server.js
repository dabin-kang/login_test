import express from "express" // express를 import
import path from 'path' // path를 import
import {fileURLToPath}from"url" // url 모듈의 함수
import {createPool} from 'mysql2/promise' // mysql을 import
import router from"./route/index.js" // 라우터를 import
import bodyParser from "body-parser"
import {dirname} from "path"

const __filename = fileURLToPath(import.meta.url)//url을 사용하는 모듈을 담을 변수
const __dirname = path.dirname(__filename)       //디렉토리 파일을 찾는 변수를 담는다.
const app = express() // express 변수선언

//db 연결 pool 생성
export const pool = createPool({
    host:'localhost',
    user:'root',
    password:'123456',
    database:'node_db',
    connectionLimit:10
})

// 미들웨어 설정
app.use(express.json())// json 요청을 처리 할 수 있도록 설정
app.use(bodyParser.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, "public"))); // 정적 파일 제공

app.use('/view',router)//기본 라우트 연결, 기본페이지

app.post("/login", async(req,res)=>{
    const {userid , password} = req.body;

    try{
        const [row] = await pool.query(
            "SELECT*FROM users WHERE userid = ? AND password =?",
            [userid,password]
        );
        if(row.length > 0){
            res.redirect("/view/test")
        }else{
            res.send("아이디 또는 비밀번호가 잘못되었습니다")
        }
    }catch(err){
        console.error(err)
        res.status(500).send("서버 오류 발생")
    }
})
    
// 서버 실행 
app.listen(80,()=>{
    console.log("서버 정상 실행")
})
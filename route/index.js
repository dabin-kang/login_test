import {Router} from "express"
import path from "path"
import {fileURLToPath} from "url"

const router = Router()
const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

//응답, 클라이언트 화면에 보여줄 라우트
router.get('/test',(req,res)=>{
    res.sendFile(path.join(__dirname,"../view/test.html"))
//      html정적파일을 보내기 위해서 사용
})

router.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,"../view/login.html"))
//      html정적파일을 보내기 위해서 사용
})


export default router;  
// 출력 한다 기본값 router로




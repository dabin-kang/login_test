import mysql from"mysql2/promise"


//db 연결 pool 생성
export const pool = createPool({
    host:'localhost',
    user:'root',
    password:'123456',
    database:'node_db',
    connectionLimit:10
})
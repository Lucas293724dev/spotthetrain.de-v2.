import express from 'express'; import cors from 'cors'; import dotenv from 'dotenv';
dotenv.config(); const app=express(); app.use(cors()); app.use(express.json());
app.get('/api/tiktok/stats',(req,res)=>res.json({followers:'128.4K',likes:'2.1M',videos:'486',following:'124',source:'backend-placeholder'}));
app.get('/api/train/live',(req,res)=>res.json({station:req.query.station||'Düren Hbf',train:'RE1',time:'12:42',platform:'3',delay:'+5 min',destination:'Aachen Hbf'}));
app.get('/api/gallery',(req,res)=>res.json([{id:1,title:'ICE 4',info:'Hochgeschwindigkeitszug auf einer Hauptstrecke.',src:'https://images.unsplash.com/photo-1517994112540-009c47ea4764?auto=format&fit=crop&w=1200&q=80'},{id:2,title:'Regionalzug',info:'Regionalverkehr mit typischer Nahverkehrsverbindung.',src:'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80'}]));
const port=process.env.PORT||3001; app.listen(port,()=>console.log('Backend on '+port));
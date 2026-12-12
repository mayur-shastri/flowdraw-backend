import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import express from 'express';
import userRouter from './routes/user.route';
import diagramRouter from './routes/diagram.route';
import invitationRouter from './routes/collabInvite.route';
import turnRouter from './routes/turn.route';
import http from 'http';
import {Server} from 'socket.io';
import socketHandlerInstance from './webrtc-signaling/SocketHandler';

const app = express();

const server = http.createServer(app);
const io = new Server(server, {cors: { origin: '*' }});

socketHandlerInstance.initialize(io);

const PORT = process.env.PORT || 5000;

const allowedOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean)
  : [
    "https://flowdraw.bytebuilderz.xyz",
    "https://www.flowdraw.bytebuilderz.xyz"
  ];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  credentials: true
}));

app.use(express.json());

app.get('/', (req, res)=>{
  res.send('Hello World');
});

app.use('/invitations', invitationRouter);
app.use('/users', userRouter);
app.use('/diagrams', diagramRouter);
app.use('/turn', turnRouter);
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  res.status(err.status || 500).json({ error: err.message || 'Something went wrong!' });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
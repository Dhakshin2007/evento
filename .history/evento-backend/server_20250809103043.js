const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
app.use(cors({
  origin: 'https://evento-hazel-eight.vercel.app', // your frontend URL
  methods: ['GET','POST','PUT','DELETE'],
  credentials: true
}));


const app = express();

// Connect Database
connectDB();

// Init Middleware
app.use(cors());
app.use(express.json({ extended: false }));

app.get('/', (req, res) => res.send('API Running'));

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/admin', require('./routes/admin'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
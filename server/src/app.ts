import express from 'express';
import cors from 'cors';
import path from 'path';
import taskRoutes from './routes/taskRoutes';

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/task', taskRoutes);

//  we might want to stream these instead of serving statically to handle cleanup
app.use('/downloads', express.static(path.join(__dirname, '../processed')));


// basic route 
app.get('/', (req, res) => {
    res.send('OnePdf is running');
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import * as tf from '@tensorflow/tfjs-node';
import path from 'path';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// ML Model placeholder
let model: tf.LayersModel | null = null;

async function loadModel() {
    try {
        // In production, load your trained PopMart model
        // model = await tf.loadLayersModel('file://./models/toy_classifier/model.json');
        console.log('ML Model loaded successfully');
    } catch (error) {
        console.error('Failed to load ML model:', error);
    }
}

app.post('/api/recognize', upload.single('image'), async (req, res) => {
    if (!req.file) {
        return res.status(400).send('No image uploaded');
    }

    console.log('Received image for recognition:', req.file.path);

    // Simulated ML inference
    // In a real app:
    // 1. Read image file
    // 2. Preprocess into tensor
    // 3. model.predict(tensor)
    // 4. Return highest probability class

    const simulatedResult = {
        toyId: 'labubu-01', // Example
        toyName: 'Labubu Classic Pink',
        series: 'Labubu',
        confidence: 0.98,
    };

    res.json(simulatedResult);
});

app.listen(port, () => {
    console.log(`DigiVault Backend listening at http://localhost:${port}`);
    loadModel();
});

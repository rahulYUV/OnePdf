import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';

const API_URL = 'http://localhost:5000/api/task';

async function testFlow() {
    try {
        // 1. Start Task
        console.log('Starting task...');
        const startRes = await axios.post(`${API_URL}/start`, { tool: 'merge' });
        const { taskId } = startRes.data;
        console.log('Task ID:', taskId);

        // 2. Upload Files
        const files = ['test1.pdf', 'test2.pdf'];
        for (const file of files) {
            console.log(`Uploading ${file}...`);
            const form = new FormData();
            form.append('file', fs.createReadStream(path.join(__dirname, '..', file)));
            await axios.post(`${API_URL}/${taskId}/upload`, form, {
                headers: { ...form.getHeaders() }
            });
        }

        // 3. Process Task
        console.log('Processing task...');
        const processRes = await axios.post(`${API_URL}/${taskId}/process`, { tool: 'merge' });
        const { downloadId } = processRes.data;
        console.log('Download ID:', downloadId);
        console.log('Status:', processRes.data.status);

        console.log('SUCCESS! Backend is working.');
    } catch (error) {
        console.error('Error:', error.response?.data || error.message);
    }
}

testFlow();

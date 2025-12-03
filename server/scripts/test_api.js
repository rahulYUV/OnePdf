"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const form_data_1 = __importDefault(require("form-data"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const API_URL = 'http://localhost:5000/api/task';
function testFlow() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            // 1. Start Task
            console.log('Starting task...');
            const startRes = yield axios_1.default.post(`${API_URL}/start`, { tool: 'merge' });
            const { taskId } = startRes.data;
            console.log('Task ID:', taskId);
            // 2. Upload Files
            const files = ['test1.pdf', 'test2.pdf'];
            for (const file of files) {
                console.log(`Uploading ${file}...`);
                const form = new form_data_1.default();
                form.append('file', fs_1.default.createReadStream(path_1.default.join(__dirname, '..', file)));
                yield axios_1.default.post(`${API_URL}/${taskId}/upload`, form, {
                    headers: Object.assign({}, form.getHeaders())
                });
            }
            // 3. Process Task
            console.log('Processing task...');
            const processRes = yield axios_1.default.post(`${API_URL}/${taskId}/process`, { tool: 'merge' });
            const { downloadId } = processRes.data;
            console.log('Download ID:', downloadId);
            console.log('Status:', processRes.data.status);
            console.log('SUCCESS! Backend is working.');
        }
        catch (error) {
            console.error('Error:', ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error.message);
        }
    });
}
testFlow();

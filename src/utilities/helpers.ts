import fs from 'fs';
import path from 'path';

export function normalizeTitle(title: string): string {
	return title.split(' ').slice(-1)[0];
}

export function readTestData(fileName: string): any {
	try {
		const filePath = path.resolve(`src/testData/${fileName}.json`);
		const fileContent = fs.readFileSync(filePath, 'utf-8');
		return JSON.parse(fileContent);
	} catch (error) {
		console.error(`Error reading test data file: ${fileName}.json`);
		return {};
	}
}

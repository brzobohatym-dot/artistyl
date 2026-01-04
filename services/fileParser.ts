export interface FileInfo {
    name: string;
    size: number;
    type: string;
    lastModified: Date;
    content?: string;
    imageData?: string;
    jsonData?: any;
    csvData?: string[][];
    metadata: {
        sizeFormatted: string;
        extension: string;
        category: string;
    };
    statistics?: {
        lines?: number;
        words?: number;
        characters?: number;
    };
}

export class FileParser {
    static async parseFile(file: File): Promise<FileInfo> {
        const baseInfo: FileInfo = {
            name: file.name,
            size: file.size,
            type: file.type || 'unknown',
            lastModified: new Date(file.lastModified),
            metadata: {
                sizeFormatted: this.formatFileSize(file.size),
                extension: this.getFileExtension(file.name),
                category: this.getFileCategory(file.type, file.name),
            },
        };

        // Parse content based on file type
        if (this.isTextFile(file)) {
            const text = await this.readAsText(file);
            baseInfo.content = text;
            baseInfo.statistics = this.calculateTextStatistics(text);
        } else if (this.isImageFile(file)) {
            baseInfo.imageData = await this.readAsDataURL(file);
        } else if (this.isJSONFile(file)) {
            const text = await this.readAsText(file);
            try {
                baseInfo.jsonData = JSON.parse(text);
                baseInfo.content = text;
            } catch (e) {
                baseInfo.content = text;
            }
        } else if (this.isCSVFile(file)) {
            const text = await this.readAsText(file);
            baseInfo.csvData = this.parseCSV(text);
            baseInfo.content = text;
        }

        return baseInfo;
    }

    private static formatFileSize(bytes: number): string {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    }

    private static getFileExtension(filename: string): string {
        const parts = filename.split('.');
        return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
    }

    private static getFileCategory(mimeType: string, filename: string): string {
        if (mimeType.startsWith('image/')) return 'Obrázek';
        if (mimeType.startsWith('video/')) return 'Video';
        if (mimeType.startsWith('audio/')) return 'Audio';
        if (mimeType.startsWith('text/')) return 'Textový soubor';
        if (mimeType.includes('pdf')) return 'PDF dokument';
        if (mimeType.includes('json') || filename.endsWith('.json')) return 'JSON data';
        if (mimeType.includes('csv') || filename.endsWith('.csv')) return 'CSV data';
        if (mimeType.includes('javascript') || filename.endsWith('.js')) return 'JavaScript';
        if (mimeType.includes('typescript') || filename.endsWith('.ts') || filename.endsWith('.tsx')) return 'TypeScript';
        if (filename.endsWith('.py')) return 'Python';
        if (filename.endsWith('.java')) return 'Java';
        if (filename.endsWith('.cpp') || filename.endsWith('.c')) return 'C/C++';
        if (mimeType.includes('xml') || filename.endsWith('.xml')) return 'XML';
        if (filename.endsWith('.md')) return 'Markdown';
        return 'Jiný';
    }

    private static isTextFile(file: File): boolean {
        const textExtensions = ['.txt', '.md', '.log', '.csv', '.json', '.xml', '.html', '.css',
                                '.js', '.ts', '.tsx', '.jsx', '.py', '.java', '.cpp', '.c', '.h',
                                '.sh', '.bat', '.yaml', '.yml', '.toml', '.ini', '.conf'];
        return file.type.startsWith('text/') ||
               textExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
    }

    private static isImageFile(file: File): boolean {
        return file.type.startsWith('image/');
    }

    private static isJSONFile(file: File): boolean {
        return file.type.includes('json') || file.name.toLowerCase().endsWith('.json');
    }

    private static isCSVFile(file: File): boolean {
        return file.type.includes('csv') || file.name.toLowerCase().endsWith('.csv');
    }

    private static readAsText(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsText(file);
        });
    }

    private static readAsDataURL(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    private static calculateTextStatistics(text: string): {
        lines: number;
        words: number;
        characters: number;
    } {
        const lines = text.split('\n').length;
        const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
        const characters = text.length;

        return { lines, words, characters };
    }

    private static parseCSV(text: string): string[][] {
        const lines = text.split('\n').filter(line => line.trim());
        return lines.map(line => {
            // Simple CSV parsing (doesn't handle all edge cases)
            const values: string[] = [];
            let current = '';
            let inQuotes = false;

            for (let i = 0; i < line.length; i++) {
                const char = line[i];
                if (char === '"') {
                    inQuotes = !inQuotes;
                } else if (char === ',' && !inQuotes) {
                    values.push(current.trim());
                    current = '';
                } else {
                    current += char;
                }
            }
            values.push(current.trim());
            return values;
        });
    }
}

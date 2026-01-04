import React, { useState, useCallback } from 'react';
import FileUpload from './FileUpload';
import FileViewer from './FileViewer';
import { FileParser, FileInfo } from '../services/fileParser';

const FileParserApp: React.FC = () => {
    const [parsedFiles, setParsedFiles] = useState<FileInfo[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFilesSelected = useCallback(async (files: File[]) => {
        setIsProcessing(true);

        try {
            const parsed = await Promise.all(
                files.map(file => FileParser.parseFile(file))
            );

            setParsedFiles(prev => [...prev, ...parsed]);
        } catch (error) {
            console.error('Error parsing files:', error);
            alert('Chyba při zpracování souborů. Zkuste to prosím znovu.');
        } finally {
            setIsProcessing(false);
        }
    }, []);

    const handleClear = useCallback(() => {
        setParsedFiles([]);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                        Analyzátor souborů
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Nahrajte soubory a prozkoumejte jejich obsah a metadata
                    </p>
                </div>

                {/* Upload Section */}
                <FileUpload onFilesSelected={handleFilesSelected} />

                {/* Processing Indicator */}
                {isProcessing && (
                    <div className="text-center my-8">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="mt-4 text-gray-600 dark:text-gray-400">Zpracování souborů...</p>
                    </div>
                )}

                {/* File Viewer */}
                <div className="mt-8">
                    <FileViewer files={parsedFiles} onClear={handleClear} />
                </div>

                {/* Instructions */}
                {parsedFiles.length === 0 && !isProcessing && (
                    <div className="max-w-2xl mx-auto mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
                            Jak to funguje?
                        </h3>
                        <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                            <li className="flex items-start">
                                <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                                <span>Nahrajte jeden nebo více souborů pomocí tlačítka nebo přetažením</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                                <span>Aplikace automaticky extrahuje metadata, obsah a statistiky</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                                <span>Podporované formáty: text, obrázky, JSON, CSV, kód a mnoho dalších</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                                <span>Všechna data zůstávají ve vašem prohlížeči - nic se neodesílá na server</span>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FileParserApp;

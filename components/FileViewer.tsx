import React from 'react';
import { FileInfo } from '../services/fileParser';

interface FileViewerProps {
    files: FileInfo[];
    onClear: () => void;
}

const FileViewer: React.FC<FileViewerProps> = ({ files, onClear }) => {
    if (files.length === 0) {
        return null;
    }

    return (
        <div className="w-full max-w-6xl mx-auto p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                    Analyzované soubory ({files.length})
                </h2>
                <button
                    onClick={onClear}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                    Vymazat vše
                </button>
            </div>

            <div className="space-y-6">
                {files.map((file, index) => (
                    <FileCard key={index} file={file} />
                ))}
            </div>
        </div>
    );
};

const FileCard: React.FC<{ file: FileInfo }> = ({ file }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            {/* File Header */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
                            {file.name}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                                {file.metadata.category}
                            </span>
                            {file.metadata.extension && (
                                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm">
                                    .{file.metadata.extension}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Metadata */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <MetadataItem label="Velikost" value={file.metadata.sizeFormatted} />
                <MetadataItem label="Typ" value={file.type || 'Neznámý'} />
                <MetadataItem
                    label="Poslední úprava"
                    value={file.lastModified.toLocaleDateString('cs-CZ')}
                />
                <MetadataItem
                    label="Čas"
                    value={file.lastModified.toLocaleTimeString('cs-CZ')}
                />
            </div>

            {/* Statistics */}
            {file.statistics && (
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        Statistiky
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                        <StatItem label="Řádky" value={file.statistics.lines} />
                        <StatItem label="Slova" value={file.statistics.words} />
                        <StatItem label="Znaky" value={file.statistics.characters} />
                    </div>
                </div>
            )}

            {/* Image Preview */}
            {file.imageData && (
                <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        Náhled
                    </h4>
                    <img
                        src={file.imageData}
                        alt={file.name}
                        className="max-w-full h-auto max-h-96 rounded-lg border border-gray-200 dark:border-gray-700"
                    />
                </div>
            )}

            {/* JSON Data */}
            {file.jsonData && (
                <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        JSON Data
                    </h4>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                        {JSON.stringify(file.jsonData, null, 2)}
                    </pre>
                </div>
            )}

            {/* CSV Data */}
            {file.csvData && file.csvData.length > 0 && (
                <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        CSV Data (prvních {Math.min(10, file.csvData.length)} řádků)
                    </h4>
                    <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-300 dark:border-gray-600">
                            <tbody>
                                {file.csvData.slice(0, 10).map((row, i) => (
                                    <tr key={i} className={i === 0 ? 'bg-gray-100 dark:bg-gray-700 font-semibold' : ''}>
                                        {row.map((cell, j) => (
                                            <td
                                                key={j}
                                                className="border border-gray-300 dark:border-gray-600 px-3 py-2 text-sm text-gray-800 dark:text-gray-200"
                                            >
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Text Content */}
            {file.content && !file.jsonData && !file.csvData && (
                <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        Obsah (prvních 1000 znaků)
                    </h4>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm whitespace-pre-wrap">
                        {file.content.substring(0, 1000)}
                        {file.content.length > 1000 && '...'}
                    </pre>
                </div>
            )}
        </div>
    );
};

const MetadataItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
        <div className="text-base font-medium text-gray-800 dark:text-gray-100">{value}</div>
    </div>
);

const StatItem: React.FC<{ label: string; value: number }> = ({ label, value }) => (
    <div className="text-center">
        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {value.toLocaleString('cs-CZ')}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
    </div>
);

export default FileViewer;

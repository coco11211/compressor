# Compressor Pro

A minimalistic, feature-rich file compressor with stunning dark mode UI for Windows 11.

![Compressor Pro](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Platform](https://img.shields.io/badge/platform-Windows%2011-lightgrey.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## Features

### Multi-Format Support
- **ZIP** - Universal format with excellent compatibility
- **TAR** - Archive without compression
- **TAR.GZ** - Compressed TAR with best compression ratios
- **GZIP** - Single file compression

### Powerful Capabilities
- **Batch Compression** - Compress multiple files and folders at once
- **Archive Browsing** - View contents of archives without extraction
- **Drag & Drop** - Intuitive file management
- **Compression Levels** - Adjustable from 1 (fastest) to 9 (best compression)
- **Password Protection** - Secure your ZIP archives (coming soon: full implementation)
- **Progress Tracking** - Real-time compression/extraction progress

### Beautiful Design
- **Dark Mode** - Stunning dark theme optimized for Windows 11
- **Smooth Animations** - Polished UI with seamless transitions
- **Modern Interface** - Figma-level UX design
- **Responsive Layout** - Adapts to any window size

## Installation

### Option 1: Portable Executable (Recommended)
1. Download `Compressor-Pro-1.0.0.exe` from the `release` folder
2. Run the executable - no installation required!
3. Start compressing files immediately

### Option 2: NSIS Installer
1. Download `Compressor-Pro-Setup-1.0.0.exe` from the `release` folder
2. Run the installer and follow the prompts
3. Choose installation directory and create shortcuts
4. Launch from Start Menu or Desktop

### Option 3: Build from Source

#### Prerequisites
- Node.js 18+ (Download from https://nodejs.org/)
- npm (comes with Node.js)

#### Build Steps
```bash
# Clone the repository
git clone <repository-url>
cd compressor

# Install dependencies
npm install

# Build for Windows
npm run build:win

# Find the built application in the 'release' folder
```

## Usage

### Compressing Files

1. **Select Compress Mode** - Click the "Compress" button at the top
2. **Add Files**:
   - Drag and drop files/folders into the drop zone
   - Or click "Browse Files" to select files manually
3. **Choose Settings**:
   - Select compression format (ZIP, TAR, TAR.GZ, GZIP)
   - Adjust compression level (1-9)
   - Add password protection (for ZIP files)
4. **Compress** - Click "Compress Files" and choose output location
5. **Done!** - Your compressed archive is ready

### Extracting Files

1. **Select Extract Mode** - Click the "Extract" button at the top
2. **Add Archive**:
   - Drag and drop the archive file
   - Or click "Browse Files" to select the archive
3. **Extract** - Click "Extract Files" and choose destination folder
4. **Done!** - Your files are extracted

### Browsing Archives

1. **Select Browse Mode** - Click the "Browse" button at the top
2. **Open Archive**:
   - Drag and drop the archive file
   - Or click "Browse Files" to select the archive
3. **View Contents** - See all files, sizes, and compression ratios
4. **Extract if Needed** - Click "Extract All" to extract the entire archive

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + W` | Close window |
| `Ctrl + Q` | Quit application |
| `Esc` | Clear current selection |

## Supported Formats

### Compression
- `.zip` - ZIP archive
- `.tar` - TAR archive
- `.tar.gz` / `.tgz` - Compressed TAR
- `.gz` - GZIP compressed file

### Extraction
- `.zip` - ZIP archive
- `.tar` - TAR archive
- `.tar.gz` / `.tgz` - Compressed TAR
- `.gz` - GZIP compressed file

## Technical Details

### Built With
- **Electron** - Desktop application framework
- **React** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Zustand** - State management
- **Archiver** - Compression engine
- **Unzipper** - Extraction engine

### System Requirements
- **OS**: Windows 11 (also works on Windows 10)
- **RAM**: 4GB minimum, 8GB recommended
- **Disk**: 100MB for installation
- **Display**: 1280x720 minimum resolution

## Performance

- **Lightning Fast**: Optimized compression algorithms
- **Memory Efficient**: Handles large files without excessive RAM usage
- **Multi-threaded**: Utilizes multiple CPU cores when available

## Troubleshooting

### App won't start
- Ensure you have the latest Windows updates installed
- Try running as administrator
- Check if antivirus is blocking the application

### Compression fails
- Verify you have write permissions to the output directory
- Ensure sufficient disk space is available
- Try with a different compression format

### Extraction fails
- Verify the archive file is not corrupted
- Ensure the archive format is supported
- Check destination folder permissions

## Development

### Run in Development Mode
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# In another terminal, start Electron
npm run dev:electron
```

### Project Structure
```
compressor/
├── electron/          # Electron main process
│   ├── main.ts       # Main process logic
│   └── preload.ts    # Preload scripts
├── src/              # React application
│   ├── components/   # UI components
│   ├── App.tsx       # Main app component
│   ├── store.ts      # State management
│   └── types.ts      # TypeScript types
├── assets/           # Application assets
└── release/          # Built applications
```

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Roadmap

- [ ] Full password protection implementation with encryption
- [ ] 7-Zip format support
- [ ] RAR extraction support
- [ ] Cloud storage integration
- [ ] Batch operations with queuing
- [ ] Archive splitting for large files
- [ ] Archive repair tools
- [ ] Themes customization

## Support

If you encounter any issues or have questions:
1. Check the Troubleshooting section above
2. Review existing GitHub issues
3. Create a new issue with detailed information

---

Made with ❤️ for Windows 11 users who appreciate great design and functionality.
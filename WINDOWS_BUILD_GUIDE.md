# Windows Build Guide for Compressor Pro

## Quick Start on Windows 11

Follow these steps to build and run Compressor Pro on your Windows 11 PC:

### Prerequisites

1. **Install Node.js**
   - Download from: https://nodejs.org/
   - Get the LTS version (v18 or v20 recommended)
   - During installation, check "Automatically install necessary tools"
   - Verify installation:
     ```cmd
     node --version
     npm --version
     ```

2. **Install Git** (if cloning from repository)
   - Download from: https://git-scm.com/download/win
   - Use default installation options

### Installation Steps

#### Option 1: From Repository

```cmd
# Open Command Prompt or PowerShell
# Navigate to where you want to install
cd C:\Users\YourUsername\Documents

# Clone the repository
git clone <repository-url>
cd compressor

# Install dependencies
npm install

# This will download all required packages including Electron
```

#### Option 2: From Source Files

```cmd
# Navigate to the compressor folder
cd path\to\compressor

# Install dependencies
npm install
```

### Building the Application

#### For Development (Test Before Building)

1. **Start the development server:**
   ```cmd
   npm run dev
   ```
   This starts Vite dev server at http://localhost:5173

2. **In a NEW Command Prompt window, start Electron:**
   ```cmd
   npm run dev:electron
   ```
   The app should now open!

#### For Production (Create Windows Executable)

1. **Build the complete application:**
   ```cmd
   npm run build:win
   ```

2. **Wait for the build to complete** (may take 5-10 minutes first time)

3. **Find your built application:**
   - Location: `release` folder in the project directory
   - Files created:
     - `Compressor-Pro-Setup-1.0.0.exe` - Installer version
     - `Compressor Pro 1.0.0.exe` - Portable version (in unpacked folder)

### Running Your Built Application

#### Portable Version (Recommended for Quick Testing)
1. Navigate to `release\win-unpacked\`
2. Double-click `Compressor Pro.exe`
3. No installation required!

#### Installer Version (For Permanent Installation)
1. Double-click `Compressor-Pro-Setup-1.0.0.exe` in the `release` folder
2. Follow installation wizard
3. Choose installation location
4. Create desktop shortcuts
5. Launch from Start Menu or Desktop

## Troubleshooting

### Issue: "npm install" fails

**Solution 1:** Clear npm cache
```cmd
npm cache clean --force
npm install
```

**Solution 2:** Delete node_modules and try again
```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

**Solution 3:** Use a different network
- Sometimes corporate/school networks block npm
- Try using a mobile hotspot or home network

### Issue: "npm run build:win" fails

**Solution 1:** Ensure you have enough disk space
- Need at least 2GB free space
- Build files are temporarily large

**Solution 2:** Disable antivirus temporarily
- Some antivirus software blocks electron-builder
- Add exception for the compressor folder

**Solution 3:** Run as Administrator
- Right-click Command Prompt
- Select "Run as Administrator"
- Navigate to folder and try again

### Issue: App won't start after building

**Solution 1:** Check Windows Defender
- Go to Windows Security
- Virus & threat protection
- Manage settings
- Add exclusion for Compressor Pro

**Solution 2:** Install Visual C++ Redistributable
- Download from: https://aka.ms/vs/17/release/vc_redist.x64.exe
- Install and restart computer

**Solution 3:** Update Windows
- Check for Windows Updates
- Install all available updates

### Issue: "Module not found" errors

**Solution:** Reinstall dependencies
```cmd
rmdir /s /q node_modules
npm install
npm run build:win
```

## Build Customization

### Change App Name
Edit `package.json`:
```json
{
  "name": "your-app-name",
  "productName": "Your App Name"
}
```

### Change App Icon
1. Create a 256x256 PNG icon
2. Save as `assets/icon.png`
3. For .ico file (optional):
   - Use online converter: https://convertio.co/png-ico/
   - Save as `assets/icon.ico`
   - Update `package.json` build section

### Change App Version
Edit `package.json`:
```json
{
  "version": "1.0.0"
}
```

## Distribution

### Sharing Your Built App

#### Option 1: Share Portable EXE
1. Zip the `release\win-unpacked` folder
2. Share the zip file
3. Users extract and run the .exe

#### Option 2: Share Installer
1. Upload `Compressor-Pro-Setup-1.0.0.exe`
2. Users download and install
3. More professional, includes uninstaller

### Creating a Signed Release

For production distribution, you should sign your app:

1. **Get a Code Signing Certificate**
   - Purchase from: DigiCert, GlobalSign, or Sectigo
   - Cost: ~$100-400/year

2. **Configure electron-builder**
   - Add certificate details to package.json
   - See: https://www.electron.build/code-signing

3. **Build signed version**
   ```cmd
   npm run build:win
   ```

## Performance Tips

### Faster Builds
- Close unnecessary applications
- Use SSD for build directory
- Increase Node.js memory:
  ```cmd
  set NODE_OPTIONS=--max-old-space-size=4096
  npm run build:win
  ```

### Smaller Build Size
Edit `package.json` to build only what you need:
```json
"build": {
  "win": {
    "target": ["portable"]  // Only build portable version
  }
}
```

## Advanced Configuration

### Building for Different Windows Versions

**For Windows 10 compatibility:**
```json
"build": {
  "win": {
    "target": [
      {
        "target": "nsis",
        "arch": ["x64", "ia32"]
      }
    ]
  }
}
```

**For 32-bit Windows:**
```cmd
npm run package -- --ia32
```

### Creating Auto-Updater

1. **Set up update server** (e.g., GitHub Releases)
2. **Configure in package.json:**
```json
"build": {
  "publish": {
    "provider": "github",
    "owner": "your-username",
    "repo": "compressor"
  }
}
```

3. **Add update checking code** to electron/main.ts

## Environment-Specific Builds

### Development Build
```cmd
npm run dev
```
- Fast compilation
- Hot reload
- Debug tools enabled

### Production Build
```cmd
npm run build:win
```
- Optimized code
- Minified assets
- No debug tools

## Need Help?

1. **Check the logs:**
   - Build logs: Check terminal output
   - Runtime logs: `%APPDATA%\compressor-pro\logs`

2. **Common Issues:**
   - See Troubleshooting section above
   - Check GitHub Issues
   - Search error messages online

3. **Still stuck?**
   - Create a GitHub issue
   - Include:
     - Error message
     - Steps to reproduce
     - Windows version
     - Node.js version

---

## Quick Reference

```cmd
# Install
npm install

# Development
npm run dev              # Start dev server
npm run dev:electron     # Start Electron (in new window)

# Production
npm run build            # Build React + Electron
npm run build:win        # Build Windows executable

# Clean build
rmdir /s /q node_modules dist release
npm install
npm run build:win
```

---

**Ready to build?** Start with `npm install` and then `npm run build:win`!

Your Windows 11 optimized file compressor will be ready in the `release` folder.

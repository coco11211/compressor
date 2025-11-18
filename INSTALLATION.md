# Installation Instructions

## For Windows 11 Users - Start Here!

Welcome! You're about to install **Compressor Pro**, a beautiful file compression app designed specifically for Windows 11.

---

## The Easiest Way: Use the Build Script

### Step-by-Step:

1. **Open the `compressor` folder**
   - Navigate to where you downloaded/cloned this project
   - You should see files like `package.json`, `README.md`, etc.

2. **Double-click `build-windows.bat`**
   - This magical script does everything for you!
   - It will:
     - Check if Node.js is installed (install it if not)
     - Install all dependencies
     - Build the Windows application
     - Show you where to find the app

3. **Wait for the build to complete**
   - First time: 5-10 minutes
   - Subsequent builds: 2-5 minutes

4. **Run your app!**
   - Find it in the `release` folder
   - Choose portable or installer version

---

## Manual Installation (If Script Doesn't Work)

### Prerequisites

1. **Node.js 18 or higher**
   - Download: https://nodejs.org/
   - Choose "LTS" version
   - Run installer with default options
   - **IMPORTANT:** Restart your computer after installation

2. **Verify Installation**
   Open Command Prompt and type:
   ```cmd
   node --version
   npm --version
   ```
   You should see version numbers.

### Installation Steps

1. **Open Command Prompt**
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to project folder**
   ```cmd
   cd C:\path\to\compressor
   ```
   (Replace with your actual path)

3. **Install dependencies**
   ```cmd
   npm install
   ```
   Wait 2-5 minutes for completion.

4. **Build the application**
   ```cmd
   npm run build:win
   ```
   Wait 5-10 minutes for completion.

5. **Find your built app**
   ```cmd
   explorer release
   ```

---

## What You Get

After building, you'll find in the `release` folder:

### 1. Portable Version (Recommended)
- **Location:** `release\win-unpacked\Compressor Pro.exe`
- **Size:** ~150MB
- **Pros:**
  - No installation needed
  - Run directly
  - Can copy to USB drive
  - Perfect for testing
- **How to use:**
  - Just double-click the .exe file
  - That's it!

### 2. Installer Version
- **Location:** `release\Compressor-Pro-Setup-1.0.0.exe`
- **Size:** ~100MB (compressed)
- **Pros:**
  - Professional installation
  - Start menu shortcuts
  - Desktop shortcut
  - Easy uninstall
- **How to use:**
  - Double-click the setup file
  - Follow installation wizard
  - Choose install location
  - Launch from Start Menu

---

## First Run

When you first run Compressor Pro:

1. **Windows SmartScreen might appear**
   - Click "More info"
   - Click "Run anyway"
   - This is normal for unsigned apps

2. **Windows Defender might scan it**
   - This is normal
   - The app is safe (you built it!)
   - Wait for scan to complete

3. **The app should open!**
   - Beautiful dark interface
   - Ready to compress files

---

## Testing the App

Try these to test it works:

1. **Compress a file:**
   - Click "Compress" mode
   - Drag a file into the app
   - Click "Compress Files"
   - Choose where to save
   - Done!

2. **Extract a file:**
   - Click "Extract" mode
   - Drag a .zip file into the app
   - Click "Extract Files"
   - Choose destination folder
   - Done!

3. **Browse an archive:**
   - Click "Browse" mode
   - Drag a .zip file into the app
   - See all files inside
   - Click "Extract All" if needed

---

## Common Issues & Solutions

### Issue: "Node.js not found"

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Download the LTS version
3. Run installer
4. **Restart your computer**
5. Try again

### Issue: "npm install" fails

**Solution 1:** Clear cache
```cmd
npm cache clean --force
npm install
```

**Solution 2:** Try different network
- Corporate/school networks sometimes block npm
- Try using home network or mobile hotspot

**Solution 3:** Delete and retry
```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

### Issue: "npm run build:win" fails

**Solution 1:** Check disk space
- Need at least 2GB free space
- Clean up some files and try again

**Solution 2:** Run as Administrator
- Right-click Command Prompt
- Select "Run as Administrator"
- Navigate to folder
- Try build command again

**Solution 3:** Disable antivirus temporarily
- Some antivirus blocks electron-builder
- Temporarily disable
- Run build
- Re-enable antivirus

### Issue: Build succeeds but app won't start

**Solution 1:** Unblock the file
- Right-click `Compressor Pro.exe`
- Click Properties
- Check "Unblock" checkbox
- Click OK
- Try running again

**Solution 2:** Add Windows Defender exception
- Open Windows Security
- Virus & threat protection
- Manage settings
- Exclusions → Add or remove exclusions
- Add the `compressor` folder

**Solution 3:** Install Visual C++ Redistributable
- Download: https://aka.ms/vs/17/release/vc_redist.x64.exe
- Install
- Restart computer
- Try again

---

## Development Mode (For Testing)

Want to test without building?

1. **Double-click `dev-windows.bat`**
   OR manually:

2. **Open Command Prompt:**
   ```cmd
   cd C:\path\to\compressor
   npm run dev
   ```

3. **In another Command Prompt:**
   ```cmd
   cd C:\path\to\compressor
   npm run dev:electron
   ```

4. **The app opens with hot-reload enabled!**
   - Make code changes
   - App updates automatically
   - Perfect for development

---

## Sharing Your Built App

### Share Portable Version:
1. Zip the `release\win-unpacked` folder
2. Upload to Google Drive / OneDrive / Dropbox
3. Share the link
4. Users extract and run

### Share Installer:
1. Upload `Compressor-Pro-Setup-1.0.0.exe`
2. Share the link
3. Users download and install

### File Size:
- Portable (zipped): ~50-60MB
- Installer: ~100MB

---

## Updating

To rebuild with latest code:

```cmd
cd C:\path\to\compressor
git pull                  # If using git
npm install               # Update dependencies
npm run build:win         # Rebuild
```

---

## Uninstalling

### If you used the installer:
1. Windows Settings
2. Apps & features
3. Find "Compressor Pro"
4. Click Uninstall

### If you used portable version:
1. Just delete the folder
2. That's it!

---

## Need More Help?

1. **Read the guides:**
   - [QUICK_START.md](QUICK_START.md) - 5-minute guide
   - [WINDOWS_BUILD_GUIDE.md](WINDOWS_BUILD_GUIDE.md) - Detailed guide
   - [README.md](README.md) - Features and usage

2. **Check common issues:**
   - See "Common Issues & Solutions" above
   - Most problems are covered there

3. **Still stuck?**
   - Create a GitHub issue
   - Include error messages
   - Describe what you tried

---

## Success Checklist

✅ Node.js installed and verified
✅ Project folder downloaded/cloned
✅ Dependencies installed (`npm install`)
✅ App built (`npm run build:win`)
✅ Found built app in `release` folder
✅ App runs without errors
✅ Can compress and extract files

If you checked all boxes - **Congratulations!** 🎉

You now have a fully functional, beautifully designed file compressor!

---

## What's Next?

- Read the [README.md](README.md) for full feature list
- Try all compression formats (ZIP, TAR, TAR.GZ, GZIP)
- Explore the Browse mode
- Adjust compression levels
- Share with friends!

**Enjoy Compressor Pro!** 🚀

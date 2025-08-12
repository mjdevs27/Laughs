# 🎭 QR Joke Generator

A fun and interactive web application that generates QR codes which, when scanned, reveal random jokes to users!

## ✨ Features

- **QR Code Generation**: Creates QR codes that contain HTML pages with jokes
- **Random Jokes**: 15+ pre-loaded jokes that rotate randomly
- **Beautiful UI**: Modern, responsive design with gradient backgrounds
- **Download Functionality**: Save QR codes as PNG images
- **Mobile Responsive**: Works perfectly on all device sizes
- **Instant Preview**: See the current joke before scanning

## 🚀 How to Use

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

4. **Generate QR Codes**:
   - Click "🎲 Generate New Joke QR" to create a new QR code
   - The QR code will contain a random joke from the collection
   - Download the QR code to share with friends

5. **Scan and Enjoy**:
   - Use your phone's camera to scan the QR code
   - A beautiful HTML page will open with the joke
   - Share the QR codes with friends for a fun surprise!

## 🛠️ Technology Stack

- **Frontend**: React 19 + Vite
- **QR Code Generation**: qrcode.js library
- **Styling**: CSS3 with modern gradients and animations
- **Build Tool**: Vite for fast development and building

## 📱 How It Works

1. **Joke Selection**: The app randomly selects a joke from a curated collection
2. **HTML Generation**: Creates a complete HTML page with the joke and beautiful styling
3. **QR Encoding**: Converts the HTML into a data URL and generates a QR code
4. **Display**: Shows the QR code with download functionality
5. **Scanning**: When scanned, the QR code opens the HTML page with the joke

## 🎨 Features

- **15+ Curated Jokes**: Clean, family-friendly jokes
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Beautiful gradients, shadows, and animations
- **Error Handling**: Graceful error handling for QR generation
- **Loading States**: Visual feedback during QR code generation

## 📦 Project Structure

```
QR code/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## 🚀 Deployment

To build for production:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## 🤝 Contributing

Feel free to add more jokes to the collection or improve the UI! The jokes array is in `src/App.jsx`.

## 📄 License

This project is open source and available under the MIT License.

---

**Enjoy generating and sharing joke QR codes! 🎉**

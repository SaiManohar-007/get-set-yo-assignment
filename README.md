# Dynamic Filterable List

A modern React application featuring an advanced filterable product list with real-time search, category filtering, and price range sliders.

![React](https://img.shields.io/badge/React-18.2.0-blue)

![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)

**Live Demo:** [https://dynamicfilterablelist.netlify.app/](https://dynamicfilterablelist.netlify.app/)

## ✨ Features

### 🛍️ Advanced Product Filtering
- **Real-time Search**: Instant product name filtering with case-insensitive matching
- **Category Filtering**: Dropdown to filter by product categories with "All" option
- **Price Range Sliders**: Dual-range sliders with synchronized numeric inputs
- **URL Persistence**: All filter states are preserved in URL query parameters
- **Responsive Grid**: Adaptive product card layout that works on all devices
- **Clear Filters**: One-click reset for all filter settings

### 🎨 Modern UI/UX
- **Clean Design**: Modern, professional interface with beautiful product cards
- **Smooth Animations**: Hover effects and transitions for better user experience
- **Responsive Layout**: Mobile-first design that adapts to all screen sizes
- **Visual Feedback**: Clear indicators for all user interactions
- **Accessible Components**: Proper focus management and keyboard navigation

### ⚡ Performance & Optimization
- **Efficient Filtering**: Optimized filtering algorithms for smooth performance
- **State Management**: Proper React state management with URL synchronization
- **No External Dependencies**: Built with pure React and modern CSS

## 🚀 Quick Start

### Prerequisites
- Node.js 14.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SaiManohar-007/get-set-yo-assignment.git
   cd get-set-yo-assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application in action.

## 📁 Project Structure

```
src/
├── components/
│   └── FilterableList.js    # Main filtering interface component
├── App.js                   # Root application component
└── index.css               # Global styles and responsive design
```

## 🔧 Core Features

### FilterableList Component
The heart of the application with comprehensive filtering capabilities:

- **Text Search Filter**
  - Real-time filtering as you type
  - Case-insensitive matching
  - Placeholder guidance for users

- **Category Filter**
  - Dynamic dropdown populated from product data
  - "All" option to show all categories
  - Easy category switching

- **Price Range Filter**
  - Dual sliders for minimum and maximum price
  - Synchronized numeric input fields
  - Visual price range display
  - Automatic validation to ensure min ≤ max

- **URL Integration**
  - All filters persist in URL query parameters
  - Shareable links that maintain filter states
  - Browser navigation support (back/forward)

### Product Display
- **Responsive Grid Layout**: Adapts to different screen sizes
- **Product Cards**: Clean, informative display of product details
- **Real-time Counter**: Shows filtered results count
- **Empty State**: Helpful message when no products match filters

## 🎯 Usage

### Basic Filtering
1. **Search by Name**: Type in the search box to filter products by name
2. **Filter by Category**: Select a category from the dropdown
3. **Set Price Range**: Use sliders or input fields to set price boundaries
4. **Clear Filters**: Use the "Clear Filters" button to reset all filters

### URL Sharing
- Copy the URL while filters are active to share the exact view
- URL parameters include:
  - `name`: Search query
  - `category`: Selected category
  - `min`: Minimum price
  - `max`: Maximum price

## 🛠️ Technical Implementation

### Built With
- **[React](https://reactjs.org/)**: Modern React with hooks
- **[React Router DOM](https://reactrouter.com/)**: URL parameter management
- **[Modern CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)**: Grid, Flexbox, and custom properties
- **[ES6+ JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)**: Modern JavaScript features

### Key React Patterns
- **Custom Hooks**: Efficient state management
- **Controlled Components**: Form elements fully controlled by React state
- **Effect Hooks**: URL parameter synchronization
- **Memoization**: Optimized re-renders for better performance

## 🎨 Customization

### Adding New Products
Edit the `mockProducts` array in `FilterableList.js`:

```jsx
const mockProducts = [
  { id: 11, name: "New Product", category: "Electronics", price: 299 },
  { id: 12, name: "Another Product", category: "Home", price: 149 },
  // ... add more products as needed
];
```

### Styling Modifications
The application uses modern CSS with:
- CSS Grid and Flexbox for layouts
- CSS custom properties for consistent theming
- Responsive design principles
- Smooth transitions and animations

## 🌟 Features in Detail

### Smart Price Filtering
- **Automatic Range Correction**: Ensures min price never exceeds max price
- **Dual Input Methods**: Both sliders and numeric inputs
- **Visual Feedback**: Real-time price display
- **Range Validation**: Prevents invalid price ranges

### Performance Optimizations
- **Efficient Re-renders**: Minimal unnecessary component updates
- **Optimized Filtering**: Fast array operations even with large datasets
- **Debounced Search**: Smooth search experience without performance issues

### User Experience
- **Instant Feedback**: Immediate visual response to filter changes
- **Intuitive Controls**: Familiar interface patterns
- **Mobile-Friendly**: Touch-optimized controls for mobile devices
- **Accessibility**: Proper labels and semantic HTML

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.



## 🙏 Acknowledgments

- Built as part of a technical assignment demonstrating modern React patterns
- Inspired by real-world e-commerce filtering requirements
- Thanks to the React community for excellent documentation and resources

---

<div align="center">

**Built with ❤️ using React**

[Live Demo](https://dynamicfilterablelist.netlify.app/) · [Report Bug](https://github.com/SaiManohar-007/get-set-yo-assignment/issues) · [Request Feature](https://github.com/SaiManohar-007/get-set-yo-assignment/issues)

</div>

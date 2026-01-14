const path = require('path');

module.exports = {
  entry: './src/index.js', // Adjust the entry point to your project's main file
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'), // Adjust the output path as needed
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        use: 'raw-loader',
      },
      {
        test: /\.ts$/,
        use: 'raw-loader',
      },
      {
        test: /\.html$/,
        use: 'raw-loader',
      },
      // Add other webpack rules as needed for different file types
    ],
  },
};

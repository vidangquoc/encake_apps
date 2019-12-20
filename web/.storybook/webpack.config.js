// https://github.com/storybooks/storybook/issues/1946
const path = require("path");

module.exports = ({config, mode}) => {
  config.resolve = {
    modules: ["node_modules"],
    extensions: [
      ".web.js", ".js", ".json", ".web.jsx", ".jsx",
      ".web.ts", ".ts", ".web.tsx", ".tsx", 
    ],
    alias: {
      "react-native$": require.resolve("react-native-web")
    }
  };

  config.module.rules.unshift({
    test: /\.(png|jpe?g|gif)$/,
    use: [
      {
        loader: "react-native-web-image-loader",
        options: {
          limit: 10000,
          name: "static/media/[name].[hash:8].[ext]",
          scalings: { "": 1}
        }
      }
    ]
  });
  
  /*
  config.module.rules.unshift({
    test: [/\.bmp$/, /\.gif$/, /\.jpe?g$/, /\.png$/],
    loader: require.resolve("url-loader"),
    options: {
      limit: 10000,
      name: "static/media/[name].[hash:8].[ext]"
    }
  });
  */

  /*
  config.module.rules.unshift({
    test: /\.(woff|woff2|eot|ttf|svg)$/,
    use: [
      {
        loader: require.resolve("file-loader"),
        options: {
          limit: 10000,
          name: "static/media/[name].[hash:8].[ext]"
        }
      }
    ],
  });
  */
 
  /*
  config.module.rules.push({
    test: /\.js$/,
    use: [
      {
        loader: require.resolve("babel-loader"),
        options: {
          plugins: [
            ["@babel/plugin-proposal-decorators", { "legacy": true }],
            ["@babel/plugin-proposal-class-properties",{ "loose": true }]
          ]
        }
      }
    ]
  });
  */
 
  config.module.rules.push({
    test: /\.js$/,
    //exclude: /node_modules[/\\](?!react-native-elements|react-native-vector-icons|react-native-safe-area-view)/,
    use: {
      loader: "babel-loader",
      options: {
        // Disable reading babel configuration
        babelrc: false,
        configFile: false,

        // The configuration for compilation
        presets: [
          "@babel/preset-env",
          "@babel/preset-react",
          "@babel/preset-flow"
        ],
        plugins: [
          "@babel/plugin-proposal-class-properties",
          "@babel/plugin-proposal-object-rest-spread"
        ]
      }
    }
  })

  config.module.rules.push({
    test: /\.(ts|tsx)$/,
    loader: require.resolve('babel-loader'),
    options: {
      presets: [['react-app', { flow: false, typescript: true }]],
    },
  });
  config.resolve.extensions.push('.ts', '.tsx');

  return config;
};

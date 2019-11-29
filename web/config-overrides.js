module.exports = function override(config, env) {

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
          //presets: ["module:metro-react-native-babel-preset"]
        }
      }
    ]
  });
  */

  return config;
}
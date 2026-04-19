const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  webpack: {
    configure: (config) => {
      config.output.publicPath = "auto";

      config.cache = false;

      config.devServer = {
        ...config.devServer,
        hot: true,
        liveReload: true,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      };      

      config.plugins.push(
        new ModuleFederationPlugin({
          name: "remoteApp",
          filename: "remoteEntry.js",
          exposes: {
            "./RemoteApp": "./src/App.jsx",
            "./CountContext": "./src/context/CountContext.jsx",
          },
          shared: {
            "react": { singleton: true, requiredVersion: false, eager: false },
            "react-dom": { singleton: true, requiredVersion: false, eager: false},
          },
        }),
      );

      return config;
    },
  },
};
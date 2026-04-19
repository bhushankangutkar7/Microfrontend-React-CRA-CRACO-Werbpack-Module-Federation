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
      };      

      config.plugins.push(
        new ModuleFederationPlugin({
          name: "host",
          remotes: {
            remoteApp: "remoteApp@http://localhost:3001/remoteEntry.js",
          },
          shared: {
            react: { singleton: true, requiredVersion: false, eager: false },
            "react-dom": { singleton: true, requiredVersion: false, eager: false },
          },
        })
      );

      return config;
    },
  },
};
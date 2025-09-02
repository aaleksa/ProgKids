const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.maxWorkers = 2; // зменшимо кількість воркерів, щоб не перевантажувати Node

module.exports = config;

import pino, { Logger, LoggerOptions } from "pino";

const isProduction = process.env.NODE_ENV === "production";

const baseConfig: LoggerOptions = {
  level: process.env.LOG_LEVEL || "info",
  name: process.env.SERVICE_NAME || "ecommerce-service",
  timestamp: pino.stdTimeFunctions.isoTime,
};

const devTransport = {
  target: "pino-pretty",
  options: {
    colorize: true,
    translateTime: "SYS:dd/mm/yyyy HH:MM:ss",
    ignore: "pid,hostname,name,time",
  },
};

const loggerConfig: LoggerOptions = {
  ...baseConfig,
  transport: isProduction ? undefined : devTransport,
};

const logger: Logger = pino(loggerConfig);

export default logger;
